import React, { useEffect, useState, useMemo } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import API from "../../../services/api";
import CommonAppBar from "../../CommonAppbar";
import { useLanguage } from "../../../context/LanguageContext";

export default function FarmerDashboardDesktop() {
  const [entries, setEntries] = useState([]);
  // const [farmerName, setFarmerName] = useState("Farmer");
  const { language, t, formatNumber } = useLanguage();

  // useEffect(() => {
  //   const fetchUser = async () => {
  //     try {
  //       const token = localStorage.getItem("token");
  //       const res = await API.get("/user/me", {
  //         headers: { Authorization: `Bearer ${token}` },
  //       });
  //       setFarmerName(res.data.farmerName || res.data.username);
  //     } catch (err) {
  //       console.error("Failed to fetch user info:", err);
  //     }
  //   };
  //   fetchUser();
  // }, []);

  const shiftMap = {
    morning: t("Morning", "सकाळ"),
    evening: t("Evening", "सायंकाळ"),
  };

  const typeMap = {
    "cow milk": t("Cow Milk", "गायीचे दूध"),
    "buffalo milk": t("Buffalo Milk", "म्हैसाचे दूध"),
  };

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/milk", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEntries(res.data);
      } catch (err) {
        console.error("Error fetching milk data:", err);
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
      <CommonAppBar
        role="farmer"
        title={t("Farmer Dashboard", "शेतकरी डॅशबोर्ड")}
      />

      <Box
        sx={{
          px: { xs: 2, sm: 4, md: 6 },
          py: 4,
          background: "linear-gradient(90deg, #e3f2fd 0%, #f1f8e9 100%)",
          minHeight: "100vh",
        }}
      >
        {/* === Welcome Section === */}
        {/* <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 5,
            backgroundColor: "#ffffffcc",
            p: 2.5,
            borderRadius: 3,
            boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            maxWidth: 600,
            mx: "auto",
          }}
        >
          <Avatar
            sx={{
              bgcolor: "#1976d2",
              width: 64,
              height: 64,
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {farmerName.charAt(0).toUpperCase()}
          </Avatar>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1565c0",
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {" "}
            {t("Welcome", "स्वागत आहे")}
          </Typography>
        </Box> */}

        {/* === Summary Cards === */}
        <Grid
          container
          spacing={3}
          sx={{ mb: 5, display: "flex", justifyContent: "center" }}
        >
          <Grid
            item
            xs={12}
            md={4}
            sx={{ display: "flex", alignItems: "center" }}
          >
            <Card
              sx={{
                bgcolor: "#e3f2fd",
                borderRadius: 3,
                boxShadow: 4,
                p: 1,
                "&:hover": { transform: "translateY(-4px)" },
                transition: "0.3s",
              }}
            >
              <CardContent>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  {t("Total Earnings (October)", "एकूण उत्पन्न (ऑक्टोबर)")}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: "#2e7d32",
                    fontWeight: 700,
                    fontSize: 24,
                    textAlign: "center",
                  }}
                >
                  ₹{formatNumber(totalAmount.toFixed(2))}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                bgcolor: "#fff3e0",
                borderRadius: 3,
                boxShadow: 4,
                p: 1,
                "&:hover": { transform: "translateY(-4px)" },
                transition: "0.3s",
              }}
            >
              <CardContent>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  {t("Total Milk Sold", "एकूण विक्री झालेले दूध")}
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    color: "#1565c0",
                    fontWeight: 700,
                    fontSize: 24,
                    textAlign: "center",
                  }}
                >
                  {formatNumber(totalMilk.toFixed(2))} {t("(L)", "(लि)")}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                bgcolor: "#f3e5f5",
                borderRadius: 3,
                boxShadow: 4,
                p: 1,
                "&:hover": { transform: "translateY(-4px)" },
                transition: "0.3s",
              }}
            >
              <CardContent>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  {t("Avg Fat / SNF / VAS", "सरासरी फॅट / एसएनएफ / वास")}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, fontSize: 20, textAlign: "center" }}
                >
                  {formatNumber(avgFat)} / {formatNumber(avgSNF)} /{" "}
                  {formatNumber(avgVAS)}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* === Milk Records (Tabular View) === */}
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            color: "#1976d2",
            fontWeight: 700,
            fontFamily: "'Poppins', sans-serif",
            textAlign: "center",
          }}
        >
          {t("Your Milk Records", "आपल्या दूध नोंदी")}
        </Typography>

        {entries.length > 0 ? (
          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 3,
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              overflowX: "auto",
            }}
          >
            <Table>
              <TableHead sx={{ backgroundColor: "#e3f2fd" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Date", "तारीख")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Shift", "शिफ्ट")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Type", "प्रकार")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Milk (L)", "दूध (लि)")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Milk (KG)", "दूध(केजी)")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Fat", "फॅट")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("SNF", "एसएनएफ")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("VAS", "वास")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Rate (₹)", "दर (₹)")}
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>
                    {t("Total (₹)", "एकूण (₹)")}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {entries.map((entry, index) => (
                  <TableRow key={index} hover>
                    <TableCell>
                      {new Date(entry.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {shiftMap[entry.shift.toLowerCase()] || entry.shift}
                    </TableCell>
                    <TableCell>
                      {typeMap[entry.type.toLowerCase()] || entry.type}
                    </TableCell>
                    <TableCell>{entry.milkLtr}</TableCell>
                    <TableCell>{entry.milkInKg}</TableCell>
                    <TableCell>{entry.fat}</TableCell>
                    <TableCell>{entry.snf}</TableCell>
                    <TableCell>{entry.vas}</TableCell>
                    <TableCell>{entry.rate}</TableCell>
                    <TableCell>
                      ₹
                      {entry.totalAmount
                        ? entry.totalAmount
                        : (entry.milkLtr * entry.rate || 0).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Typography
            sx={{
              mt: 3,
              color: "#999",
              textAlign: "center",
              width: "100%",
              fontStyle: "italic",
            }}
          >
            {t("No records found.", "नोंदी सापडल्या नाहीत.")}
          </Typography>
        )}
      </Box>
    </>
  );
}
