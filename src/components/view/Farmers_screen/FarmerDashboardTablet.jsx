import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import API from "../../../services/api";
import CommonAppBar from "../../CommonAppbar";

export default function FarmerDashboardTablet() {
  const [entries, setEntries] = useState([]);
  const [farmerName] = useState(localStorage.getItem("farmerName") || "Farmer");

  useEffect(() => {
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
    fetchEntries();
  }, []);

  const currentMonth = new Date().getMonth();
  const monthlyEntries = useMemo(
    () => entries.filter((e) => new Date(e.date).getMonth() === currentMonth),
    [entries]
  );

  const totalAmount = monthlyEntries.reduce(
    (sum, e) => sum + (e.totalAmount || e.milkLtr * e.rate || 0),
    0
  );
  const totalMilk = monthlyEntries.reduce(
    (sum, e) => sum + (e.milkLtr || 0),
    0
  );
  const avgFat =
    monthlyEntries.length > 0
      ? (
          monthlyEntries.reduce((sum, e) => sum + (e.fat || 0), 0) /
          monthlyEntries.length
        ).toFixed(2)
      : 0;
  const avgSNF =
    monthlyEntries.length > 0
      ? (
          monthlyEntries.reduce((sum, e) => sum + (e.snf || 0), 0) /
          monthlyEntries.length
        ).toFixed(2)
      : 0;
  const avgVAS =
    monthlyEntries.length > 0
      ? (
          monthlyEntries.reduce((sum, e) => sum + (e.vas || 0), 0) /
          monthlyEntries.length
        ).toFixed(2)
      : 0;

  return (
    <>
      <CommonAppBar role="farmer" title="Farmer Dashboard" />
      <Box sx={{ px: 3, py: 3 }}>
        {/* Welcome */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
          <Avatar
            sx={{ bgcolor: "#1976d2", width: 56, height: 56, fontSize: 24 }}
          >
            {farmerName.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "#1565c0" }}>
            Welcome, {farmerName}!
          </Typography>
        </Box>

        {/* Summary Cards: 2-column */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6}>
            <Card sx={{ p: 2, borderRadius: 3, bgcolor: "#e3f2fd" }}>
              <CardContent>
                <Typography variant="body2">
                  Total Earnings (This Month)
                </Typography>
                <Typography variant="h5" color="#2e7d32" fontWeight={700}>
                  ₹{totalAmount.toFixed(2)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ p: 2, borderRadius: 3, bgcolor: "#fff3e0" }}>
              <CardContent>
                <Typography variant="body2">Total Milk Sold</Typography>
                <Typography variant="h6" fontWeight={700}>
                  {totalMilk.toFixed(2)} L
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ p: 2, borderRadius: 3, bgcolor: "#f3e5f5" }}>
              <CardContent>
                <Typography variant="body2">Avg Fat / SNF / VAS</Typography>
                <Typography variant="h6" fontWeight={700}>
                  {avgFat} / {avgSNF} / {avgVAS}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Records */}
        <Typography
          variant="h6"
          sx={{ mb: 2, color: "#1976d2", fontWeight: 600 }}
        >
          Your Milk Records
        </Typography>

        <Grid container spacing={2}>
          {entries.length > 0 ? (
            entries.map((entry, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{ display: "flex", gap: 1, alignItems: "center" }}
                      >
                        <LocalDrinkIcon sx={{ color: "#1976d2" }} />
                        <Typography sx={{ fontWeight: 600, fontSize: 13 }}>
                          {new Date(entry.date).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: 13 }}>
                        {entry.shift} | {entry.type}
                      </Typography>
                      <Typography sx={{ fontWeight: 600, color: "#2e7d32" }}>
                        ₹
                        {entry.totalAmount ||
                          (entry.milkLtr * entry.rate).toFixed(2)}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Typography
              sx={{ mt: 2, color: "#999", textAlign: "center", width: "100%" }}
            >
              No milk entries found
            </Typography>
          )}
        </Grid>
      </Box>
    </>
  );
}
