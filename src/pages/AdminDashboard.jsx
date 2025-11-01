import React, { useEffect, useState } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import API from "../services/api";
import CommonAppBar from "../components/CommonAppbar";
import AdminDashboardMobile from "../components/AdminDashboardMobile";
import AdminDashboardDesktop from "../components/AdminDashboardDesktop";

export default function AdminDashboard() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [entries, setEntries] = useState([]);

  const fetchEntries = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/milk", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return (
    <>
      <CommonAppBar role="admin" />
      {isMobile ? <AdminDashboardMobile /> : <AdminDashboardDesktop />}
    </>
  );
}
