import React, { useEffect, useState, useMemo } from "react";
import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import LocalDrinkIcon from "@mui/icons-material/LocalDrink";
import API from "../../../services/api";
import CommonAppBar from "../../CommonAppbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

export default function FarmerDashboardMobile() {
  const [entries, setEntries] = useState([]);
  const [farmerName, setFarmerName] = useState("Farmer");
  const navigate = useNavigate();
  const location = useLocation();
  const { t, formatNumber } = useLanguage();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFarmerName(res.data.farmerName || res.data.username);
      } catch (err) {
        console.error("Failed to fetch user info:", err);
      }
    };
    fetchUser();
  }, []);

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
  }, [location]);

  const currentMonth = new Date().getMonth();
  const monthlyEntries = useMemo(
    () => entries.filter((e) => new Date(e.date).getMonth() === currentMonth),
    [entries]
  );

  const totalAmount = monthlyEntries.reduce(
    (sum, e) =>
      sum +
      (e.totalAmount !== undefined
        ? e.totalAmount
        : (e.milkLtr || 0) * (e.rate || 0)),
    0
  );

  const totalMilk = monthlyEntries.reduce(
    (sum, e) => sum + (e.milkLtr || 0),
    0
  );

  const avgFat = monthlyEntries.length
    ? (
        monthlyEntries.reduce((sum, e) => sum + (e.fat || 0), 0) /
        monthlyEntries.length
      ).toFixed(2)
    : 0;

  const avgSNF = monthlyEntries.length
    ? (
        monthlyEntries.reduce((sum, e) => sum + (e.snf || 0), 0) /
        monthlyEntries.length
      ).toFixed(2)
    : 0;

  const avgVAS = monthlyEntries.length
    ? (
        monthlyEntries.reduce((sum, e) => sum + (e.vas || 0), 0) /
        monthlyEntries.length
      ).toFixed(2)
    : 0;

  return (
    <>
      <CommonAppBar
        role="farmer"
        title={t("Farmer Dashboard", "शेतकरी डॅशबोर्ड")}
      />

      <Box className="px-4 py-5">
        {/* Welcome Section */}
        <Box className="flex flex-col items-center mb-6 text-center">
          <Typography
            variant="h6"
            className="font-bold text-[#1565c0] text-lg sm:text-xl md:text-2xl"
          >
            {t("Welcome,", "स्वागत आहे,")} {farmerName}!
          </Typography>
        </Box>

        {/* Summary Cards */}
        <Grid container spacing={2} className="mb-2">
          {/* Total Earnings */}
          <Grid item xs={12}>
            <Card
              sx={{
                backgroundColor: "#e3f2fd",
                borderRadius: "16px",
                boxShadow: 3,
                "&:hover": {
                  boxShadow: 6,
                  transform: "translateY(-2px)",
                  transition: "0.3s",
                },
              }}
              className="w-full sm:w-[90%] mx-auto"
            >
              <CardContent className="text-center py-4">
                <Typography
                  variant="body2"
                  sx={{ color: "#1565c0", fontWeight: 500 }}
                  className="text-sm sm:text-base"
                >
                  {t("Total Earnings (October)", "एकूण उत्पन्न (ऑक्टोबर)")}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ color: "#2e7d32", fontWeight: 700 }}
                  className="text-lg sm:text-xl"
                >
                  ₹{formatNumber(totalAmount.toFixed(2))}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Total Milk Sold */}
          <Grid item xs={6}>
            <Card
              sx={{
                backgroundColor: "#fff3e0",
                borderRadius: "16px",
                boxShadow: 3,
                "&:hover": {
                  boxShadow: 6,
                  transform: "translateY(-2px)",
                  transition: "0.3s",
                },
              }}
              className="w-full"
            >
              <CardContent className="text-center py-3">
                <Typography
                  sx={{ color: "#e65100", fontWeight: 500 }}
                  className="text-sm sm:text-base"
                >
                  {t("Total Milk Sold", "एकूण विक्री दूध")}
                </Typography>
                <Typography
                  sx={{ fontWeight: 700 }}
                  className="text-base sm:text-lg"
                >
                  {formatNumber(totalMilk.toFixed(2))} {t("L", "(लि)")}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Average Fat / SNF / VAS */}
          <Grid item xs={6}>
            <Card
              sx={{
                backgroundColor: "#f3e5f5",
                borderRadius: "16px",
                boxShadow: 3,
                "&:hover": {
                  boxShadow: 6,
                  transform: "translateY(-2px)",
                  transition: "0.3s",
                },
              }}
              className="w-full"
            >
              <CardContent className="text-center py-3">
                <Typography
                  sx={{ color: "#6a1b9a", fontWeight: 500 }}
                  className="text-sm sm:text-base"
                >
                  {t("Avg Fat / SNF / VAS", "सरासरी फॅट / SNF / VAS")}
                </Typography>
                <Typography
                  sx={{ fontWeight: 700 }}
                  className="text-base sm:text-lg"
                >
                  {formatNumber(avgFat)} / {formatNumber(avgSNF)} /{" "}
                  {formatNumber(avgVAS)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* View Records Shortcut */}
        <Card
          onClick={() => navigate("/farmer/records")}
          sx={{
            backgroundColor: "#e0f7fa",
            borderRadius: "16px",
            boxShadow: 3,
            cursor: "pointer",
            "&:hover": {
              boxShadow: 6,
              transform: "translateY(-2px)",
              transition: "0.3s",
            },
          }}
          className="mt-4 w-full sm:w-[90%] mx-auto"
        >
          <CardContent className="flex flex-col items-center text-center py-5">
            <LocalDrinkIcon sx={{ fontSize: 40, color: "#1976d2" }} />
            <Typography
              variant="h6"
              sx={{ mt: 1, fontWeight: "bold", fontSize: 16 }}
              className="text-gray-800 text-base sm:text-lg"
            >
              {t("View All Records", "सर्व नोंदी पहा")}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
