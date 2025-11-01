// src/Pages/FarmerRecordsPage.jsx
import React from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import FarmerRecordsMobile from "./view/FarmersRecords/FarmerRecordsMobile";
import FarmerRecordsDesktop from "./view/FarmersRecords/FarmerRecordsDesktop";

export default function FarmerRecordsPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return isMobile ? <FarmerRecordsMobile /> : <FarmerRecordsDesktop />;
}
