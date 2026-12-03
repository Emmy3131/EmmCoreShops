export const extractStaffList = (responseData) => {
  const candidates = [
    responseData?.data?.staff,
    responseData?.staff,
    responseData?.data?.data?.staff,
    responseData?.data?.users,
    responseData?.users,
    responseData?.data,
    responseData,
  ];

  return candidates.find(Array.isArray) || [];
};

export const getStaffName = (staff) => {
  const firstName = staff?.firstName || "";
  const lastName = staff?.lastName || "";

  return `${firstName} ${lastName}`.trim() || "Unnamed Staff";
};

export const getStaffProfileName = (profile) => {
  const profiles = {
    "product-manager": "Product Manager",
    "order-manager": "Order Manager",
    "customer-relations-manager": "Customer Relations Manager",
    custom: "Custom Permissions",
  };

  return profiles[profile] || "Assistant Admin";
};

export const isStaffActive = (staff) => {
  if (typeof staff?.isActive === "boolean") {
    return staff.isActive;
  }

  if (typeof staff?.active === "boolean") {
    return staff.active;
  }

  if (staff?.status) {
    return !["inactive", "disabled", "suspended"].includes(
      String(staff.status).toLowerCase()
    );
  }

  return true;
};
