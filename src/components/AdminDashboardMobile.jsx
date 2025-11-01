// src/components/Dashboard/AdminDashboardMobile.jsx
import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
// your existing component

import DashboardCards from "./Dashboard";
import API from "../services/api";

export default function AdminDashboardMobile() {
  const [dairyName] = useState("My Dairy");
  const [entries, setEntries] = useState([]);

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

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
    <Box
      p={2}
      sx={{
        background: "linear-gradient(180deg, #e0f7fa 0%, #f1f8e9 100%)",
        minHeight: "100vh",
      }}
    >
      <Box
        textAlign="center"
        sx={{
          borderRadius: 2,
          py: 2,
          px: 1,
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
          backgroundColor: "#ffffffcc",
          mb: 2,
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          sx={{
            color: "#00695C",
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "0.5px",
          }}
        >
          {dairyName}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#455A64",
            fontWeight: 500,
            mt: 0.5,
            fontSize: "0.85rem",
            fontFamily: "'Roboto', sans-serif",
          }}
        >
          {today}
        </Typography>
      </Box>

      {/* Show DashboardCards only */}
      <DashboardCards entries={entries} />
    </Box>
  );
}
