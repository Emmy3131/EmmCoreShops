
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import api from "../library/api";

import {
  getGuestCartItems,
  removeGuestItem,
} from "../library/guestCart";

const AuthContext = createContext(null);

/* =====================================================
   CLEAR AUTHENTICATION STORAGE
===================================================== */

const clearAuthStorage = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

/* =====================================================
   GET PRODUCT ID FROM GUEST CART ITEM
===================================================== */

const getGuestProductId = (item) => {
  const product = item?.product;

  if (!product) return null;

  if (typeof product === "string") {
    return product;
  }

  return product._id || product.id || null;
};

/* =====================================================
   MERGE GUEST CART AFTER LOGIN
===================================================== */

const mergeGuestCart = async () => {
  let guestItems = [];

  try {
    guestItems = getGuestCartItems();
  } catch (error) {
    console.error("Could not read guest cart:", error);

    return {
      successCount: 0,
      failedCount: 0,
    };
  }

  if (!Array.isArray(guestItems) || guestItems.length === 0) {
    return {
      successCount: 0,
      failedCount: 0,
    };
  }

  let successCount = 0;
  let failedCount = 0;

  for (const item of guestItems) {
    const productId = getGuestProductId(item);
    const quantity = Number(item?.quantity);

    if (
      !productId ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      console.warn("Invalid guest cart item:", item);
      failedCount++;
      continue;
    }

    try {
      await api.post("/cart", {
        productId: String(productId),
        quantity,
      });

      removeGuestItem(String(productId));

      successCount++;
    } catch (error) {
      failedCount++;

      console.error(
        `Could not merge product ${productId}:`,
        error.response?.data?.message || error.message
      );
    }
  }

  window.dispatchEvent(new Event("cart-updated"));
  window.dispatchEvent(new Event("guest-cart-updated"));

  return {
    successCount,
    failedCount,
  };
};

/* =====================================================
   AUTH PROVIDER
===================================================== */

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* =====================================================
     INITIALIZE AUTHENTICATION

     IMPORTANT:
     localStorage user data is NEVER trusted until
     the backend verifies the token.
  ===================================================== */

  const initAuth = useCallback(async () => {
    const token = localStorage.getItem("token");

    // No token means no authenticated session.
    if (!token) {
      clearAuthStorage();
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      // Verify the session directly with the backend.
      const response = await api.get("/users/me");

      // Prevent an old request from restoring a session
      // after logout or another login.
      if (localStorage.getItem("token") !== token) {
        return;
      }

      if (response.data?.status !== "success") {
        throw new Error("Authentication verification failed.");
      }

      const responseData = response.data.data;
      const freshUser = responseData?.user || responseData;

      // Require a valid authenticated user response.
      if (
        !freshUser ||
        typeof freshUser !== "object" ||
        !freshUser._id ||
        !freshUser.role
      ) {
        throw new Error("Invalid authentication response.");
      }

      const authenticatedUser = {
        ...freshUser,
        token,
      };

      // Only now is the user considered authenticated.
      setUser(authenticatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(authenticatedUser)
      );

      // Merge guest cart separately.
      // Cart errors must not invalidate authentication.
      try {
        await mergeGuestCart();
      } catch (error) {
        console.error("Guest cart merge failed:", error);
      }

    } catch (error) {
      // Do not clear a newer session created during this request.
      if (localStorage.getItem("token") !== token) {
        return;
      }

      console.error(
        "Authentication verification failed:",
        error.response?.data?.message || error.message
      );

      // Fail closed: an unverifiable session is not authenticated.
      clearAuthStorage();
      setUser(null);

    } finally {
      setLoading(false);
    }
  }, []);

  /* =====================================================
     INITIALIZE SESSION ON APP LOAD
  ===================================================== */

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  /* =====================================================
     LOGIN
  ===================================================== */

  const login = async (userData, token) => {
    if (!userData || !token) {
      throw new Error("Login requires user data and a token.");
    }

    if (!userData._id || !userData.role) {
      throw new Error("Invalid user information returned by login.");
    }

    const authenticatedUser = {
      ...userData,
      token,
    };

    localStorage.setItem("token", token);

    localStorage.setItem(
      "user",
      JSON.stringify(authenticatedUser)
    );

    setUser(authenticatedUser);
    setLoading(false);

    // A successful login must not fail because of cart merging.
    const mergeResult = await mergeGuestCart();

    return mergeResult;
  };

  /* =====================================================
     LOGOUT
  ===================================================== */

  const logout = () => {
    // Immediately remove local authentication.
    clearAuthStorage();

    setUser(null);
    setLoading(false);

    // Notify other application components.
    window.dispatchEvent(new Event("cart-updated"));
    window.dispatchEvent(new Event("auth:session-expired"));

    // Notify backend without blocking frontend logout.
    api.post("/users/logout").catch((error) => {
      console.warn(
        "Backend logout request failed:",
        error.response?.data?.message || error.message
      );
    });
  };

  /* =====================================================
     HANDLE EXPIRED OR INVALID SESSIONS
  ===================================================== */

  useEffect(() => {
    const handleSessionExpired = () => {
      clearAuthStorage();

      setUser(null);
      setLoading(false);
    };

    window.addEventListener(
      "auth:session-expired",
      handleSessionExpired
    );

    return () => {
      window.removeEventListener(
        "auth:session-expired",
        handleSessionExpired
      );
    };
  }, []);

  /* =====================================================
     AUTH CONTEXT VALUE
  ===================================================== */

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* =====================================================
   AUTH HOOK
===================================================== */

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
};
