
import { Routes, Route, BrowserRouter } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoutes";

import MainLayout from "./Layout/MainLayout";
import AuthLayout from "./Layout/AuthLayout";
import UserLayout from "./Layout/UserLayout";
import VendorLayout from "./Layout/VendorLayout";
import AdminLayout from "./Layout/AdminLayout";

/* ================= SUPER ADMIN ================= */
import SuperAdminLayout from "./Layout/SuperAdminLayout";
import SuperAdminDashboard from "./pages/SupperAdmin/SuperAdminDashbord";
import StaffList from "./pages/SupperAdmin/Staffs/StaffList";
import CreateStaff from "./pages/SupperAdmin/Staffs/CreateStaff";
import EditStaff from "./pages/SupperAdmin/Staffs/EditStaffs";

/* ================= PUBLIC ================= */
import Home from "./pages/public/Home";
import Cart from "./pages/public/Cart";
import Deals from "./pages/public/Deal";
import StaticPage from "./component/CMS/StaticsPages";
import AllProduct from "./pages/public/AllProducts";
import NewArrival from "./pages/public/NewArrivalPage";
import TrendingProducts from "./pages/public/TrendingProductsPage";
import SearchProducts from "./pages/public/SearchProducts";
import CategoryProducts from "./pages/public/categories/CategoryProduct";
import ProductDetails from "./pages/public/ProductDetails";
import PreviewPage from "./pages/PreviewPage";

/* ================= AUTH ================= */
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

/* ================= USER ================= */
import MyOrder from "./pages/User/MyOrder";
import Refferal from "./pages/User/Refferal";
import MySavedItems from "./pages/User/MySavedItems";
import SellOnEmmCoreShopes from "./component/SellOnEmmcore/SellOnEmmCoreShopes";
import UserProfile from "./pages/User/Profile";
import Checkout from "./pages/User/CheckOut";
import PaymentSuccess from "./pages/User/PaymentSuccess";
import Withdrawal from "./pages/User/Withdrawal";

/* ================= VENDOR ================= */
import VendorDashboard from "./pages/Vendor/VendorDashboard";

/* ================= ADMIN ================= */
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Users from "./pages/Admin/Users";
import Orders from "./pages/Admin/Orders";
import Products from "./pages/Admin/products/Products";
import AddProduct from "./pages/Admin/products/AddProducts";
import EditProduct from "./pages/Admin/products/EditProduct";
import Category from "./pages/Admin/category/Category";
import AddCategory from "./pages/Admin/category/AddCategory";
import EditCategory from "./pages/Admin/category/EditCategory";
import Reviews from "./pages/Admin/Reviews";
import Report from "./pages/Admin/Report";
import Profile from "./pages/Admin/Profile";
import Vendors from "./pages/Admin/Vendors";
import NewsletterSub from "./pages/Admin/NewsletterSub";
import AddHeroBanners from "./pages/Admin/HeroBanners/AddHeroBanner";
import HeroBanners from "./pages/Admin/HeroBanners/HeroBanners";
import EditHeroBanner from "./pages/Admin/HeroBanners/EditHeroBanner";
import PageList from "./pages/Admin/CMSPages/PageList";
import CreateCMSPage from "./pages/Admin/CMSPages/CreateCMSPage";
import EditCMSPage from "./pages/Admin/CMSPages/EditCMSPage";
import ReferralManagement from "./pages/Admin/ReferralManagement";
import WithdrawalManagement from "./pages/Admin/WithdrawalManagement";
import AdminList from "./pages/SupperAdmin/Admins/AdminList";
import CreateAdmin from "./pages/SupperAdmin/Admins/CreateAdmin";
import EditAdmin from "./pages/SupperAdmin/Admins/EditAdmin";

import { useAuth } from "./Context/AuthContext";
import ScrollToTop from "./Context/ScrollToTop";

const AppRouter = () => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading session...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        {/* =====================================================
            PUBLIC WEBSITE
        ===================================================== */}

        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/deals" element={<Deals />} />

          <Route path="/category/:id" element={<CategoryProducts />} />
          <Route path="/search" element={<SearchProducts />} />
          <Route path="/page/:slug" element={<StaticPage />} />
          <Route path="/products" element={<AllProduct />} />

          <Route
            path="/products/new-arrivals"
            element={<NewArrival />}
          />

          <Route
            path="/products/trending"
            element={<TrendingProducts />}
          />

          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/preview/:slug" element={<PreviewPage />} />

          {/* =====================================================
              CUSTOMER AREA
              ONLY CUSTOMER ACCOUNTS
          ===================================================== */}

          <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
            <Route element={<UserLayout />}>
              <Route path="/user/orders" element={<MyOrder />} />
              <Route path="/user/refferal" element={<Refferal />} />
              <Route path="/wishlist" element={<MySavedItems />} />

              <Route
                path="/sell"
                element={<SellOnEmmCoreShopes />}
              />

              <Route path="/profile" element={<UserProfile />} />
              <Route path="/checkout" element={<Checkout />} />

              <Route
                path="/payment-success"
                element={<PaymentSuccess />}
              />

              <Route path="/withdrawal" element={<Withdrawal />} />
            </Route>
          </Route>
        </Route>

        {/* =====================================================
            VENDOR AREA
            ONLY VENDOR ACCOUNTS
        ===================================================== */}

        <Route element={<ProtectedRoute allowedRoles={["vendor"]} />}>
          <Route element={<VendorLayout />}>
            <Route
              path="/vendor/dashboard"
              element={<VendorDashboard />}
            />
          </Route>
        </Route>

        {/* =====================================================
            SUPER ADMIN AREA
            ONLY SUPERADMIN
        ===================================================== */}

        <Route
          element={<ProtectedRoute allowedRoles={["superadmin"]} />}
        >
          <Route element={<SuperAdminLayout />}>
            <Route
              path="/superadmin"
              element={<SuperAdminDashboard />}
            />

            <Route
              path="/superadmin/staff"
              element={<StaffList />}
            />

            <Route
              path="/superadmin/staff/create"
              element={<CreateStaff />}
            />

            <Route
              path="/superadmin/staff/:id"
              element={<EditStaff />}
            />

            <Route
              path="/superadmin/admins"
              element={<AdminList />}
            />

            <Route
              path="/superadmin/admins/create"
              element={<CreateAdmin />}
            />

            <Route
              path="/superadmin/admins/:id"
              element={<EditAdmin />}
            />
          </Route>
        </Route>

        {/* =====================================================
            ADMIN AND ASSISTANT ADMIN AREA
        ===================================================== */}

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["superadmin", "admin", "subadmin"]}
            />
          }
        >
          <Route element={<AdminLayout />}>

            {/* -----------------------------------------------
                GENERAL ADMIN DASHBOARD
                Available to all admin roles.
            ----------------------------------------------- */}

            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin/profile"
              element={<Profile />}
            />

            {/* -----------------------------------------------
                CUSTOMER MANAGEMENT
                Requires customers:read for subadmins.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  requiredPermissions={["customers:read"]}
                />
              }
            >
              <Route path="/admin/users" element={<Users />} />
            </Route>

            {/* -----------------------------------------------
                ORDER MANAGEMENT
                Requires orders:read for subadmins.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  requiredPermissions={["orders:read"]}
                />
              }
            >
              <Route path="/admin/orders" element={<Orders />} />
            </Route>

            {/* -----------------------------------------------
                PRODUCT MANAGEMENT
                Requires products:read.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  requiredPermissions={["products:read"]}
                />
              }
            >
              <Route
                path="/admin/products"
                element={<Products />}
              />

              <Route
                path="/admin/category"
                element={<Category />}
              />
            </Route>

            {/* -----------------------------------------------
                CREATE PRODUCTS AND CATEGORIES
                Requires products:create.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  requiredPermissions={["products:create"]}
                />
              }
            >
              <Route
                path="/admin/products/add"
                element={<AddProduct />}
              />

              <Route
                path="/admin/category/add"
                element={<AddCategory />}
              />
            </Route>

            {/* -----------------------------------------------
                EDIT PRODUCTS AND CATEGORIES
                Requires products:update.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  requiredPermissions={["products:update"]}
                />
              }
            >
              <Route
                path="/admin/products/edit/:id"
                element={<EditProduct />}
              />

              <Route
                path="/admin/category/edit/:id"
                element={<EditCategory />}
              />
            </Route>

            {/* -----------------------------------------------
                FULL ADMIN ONLY SECTIONS

                These sections currently have no dedicated
                assistant-admin permissions in UserModel.

                Only admin and superadmin can access them.
            ----------------------------------------------- */}

            <Route
              element={
                <ProtectedRoute
                  allowedRoles={["admin", "superadmin"]}
                />
              }
            >
              {/* Hero banners */}
              <Route
                path="/admin/hero-banners"
                element={<HeroBanners />}
              />

              <Route
                path="/admin/hero-banners/edit/:id"
                element={<EditHeroBanner />}
              />

              <Route
                path="/admin/hero-banners/add"
                element={<AddHeroBanners />}
              />

              {/* Newsletter */}
              <Route
                path="/admin/newsletter"
                element={<NewsletterSub />}
              />

              {/* Reviews */}
              <Route
                path="/admin/reviews"
                element={<Reviews />}
              />

              {/* Referrals */}
              <Route
                path="/admin/referral"
                element={<ReferralManagement />}
              />

              {/* Reports */}
              <Route
                path="/admin/report"
                element={<Report />}
              />

              {/* Vendors */}
              <Route
                path="/admin/vendors"
                element={<Vendors />}
              />

              {/* CMS */}
              <Route
                path="/admin/cms-pages"
                element={<PageList />}
              />

              <Route
                path="/admin/cms-pages/create"
                element={<CreateCMSPage />}
              />

              <Route
                path="/admin/cms-pages/edit/:id"
                element={<EditCMSPage />}
              />

              {/* Withdrawals */}
              <Route
                path="/admin/withdral"
                element={<WithdrawalManagement />}
              />
            </Route>

          </Route>
        </Route>

        {/* =====================================================
            AUTHENTICATION
        ===================================================== */}

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-password/:token"
            element={<ResetPassword />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
