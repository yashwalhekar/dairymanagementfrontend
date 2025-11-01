// src/Pages/FarmerDashboard.jsx
import React from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import FarmerDashboardMobile from "../components/view/Farmers_screen/FarmerDashboardMobile";
import FarmerDashboardTablet from "../components/view/Farmers_screen/FarmerDashboardTablet";
import FarmerDashboardDesktop from "../components/view/Farmers_screen/FarmerDashboardDesktop";

export default function FarmerDashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  if (isMobile) return <FarmerDashboardMobile />;
  if (isTablet) return <FarmerDashboardTablet />;
  return <FarmerDashboardDesktop />;
}
