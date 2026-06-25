import React from "react";
import { Navigate } from "react-router-dom";
import { useStore } from "../store/useStore";

export const ProtectedRoute = ({ children, requireUser = false, requireCategories = false }) => {
  const { user, categories } = useStore();
  const hasUser = user.name && user.email;

  if (requireCategories) {
    if (!hasUser) return <Navigate to="/" replace />;
    if (categories.length < 3) return <Navigate to="/categories" replace />;
  } else if (requireUser) {
    if (!hasUser) return <Navigate to="/" replace />;
  }

  return children;
};
