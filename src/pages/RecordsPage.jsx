// src/pages/RecordsPage.jsx
import React, { useEffect, useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";
import CommonAppBar from "../components/CommonAppbar";
import RecordsTable from "../components/RecordTable";
import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";
import AdminRecordsMobile from "../components/view/Admin_Records/AdminRecordsMobile";
import AdminRecordsDesktop from "../components/view/Admin_Records/AdminRecordsDesktop";

export default function RecordsPage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return <>{isMobile ? <AdminRecordsMobile /> : <AdminRecordsDesktop />}</>;
}
