import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
} from "@mui/material";
import DashboardCards from "./Dashboard";
import adminAPI from "../services/adminApi";
import { useLanguage } from "../context/LanguageContext";

export default function AdminDashboardDesktop() {
  const [dairyName] = useState("My Dairy");
  const [farmers, setFarmers] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(10);

  const { language, t, formatNumber } = useLanguage();

  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const fetchFarmers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await adminAPI.get("/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // filter out admins
      const nonAdminUsers = res.data.filter((user) => user.role !== "admin");

      setFarmers(nonAdminUsers);
    } catch (err) {
      console.error(err);
    }
  };
  console.log(farmers);
  useEffect(() => {
    fetchFarmers();
  }, []);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const paginatedFarmers = farmers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box
      p={4}
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(90deg, #e0f7fa 0%, #f1f8e9 100%)",
      }}
    >
      {/* Header Section */}
      <Box
        textAlign="center"
        sx={{
          borderRadius: 3,
          py: 3,
          px: 2,
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
          backgroundColor: "#ffffffcc",
          maxWidth: "700px",
          mx: "auto",
          mb: 5,
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{
            color: "#00695C",
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: "0.5px",
          }}
        >
          {t(dairyName, "शिवशक्ती डेअरी")}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: "#455A64",
            fontWeight: 500,
            mt: 1,
            fontFamily: "'Roboto', sans-serif",
          }}
        >
          {t(today, formatNumber(today))}
        </Typography>
      </Box>

      {/* Dashboard Cards */}
      <Box
        maxWidth="1200px"
        mx="auto"
        sx={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 3,
          mb: 5,
        }}
      >
        <DashboardCards entries={farmers} />
      </Box>

      {/* Farmers Table */}
      <Box
        maxWidth="900px"
        mx="auto"
        sx={{
          backgroundColor: "#ffffffcc",
          p: 3,
          borderRadius: 3,
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={600}
          sx={{
            mb: 2,
            color: "#004D40",
            fontFamily: "'Poppins', sans-serif",
            textAlign: "center",
          }}
        >
          {t("Farmer List", "शेतकऱ्यांची यादी")}
        </Typography>

        {farmers.length > 0 ? (
          <>
            <TableContainer
              component={Paper}
              elevation={3}
              sx={{
                borderRadius: 2,
                // border: "2px solid ",
                overflow: "hidden",
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#0989bbff" }}>
                    <TableCell
                      align="center"
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        borderRight: "1px solid #00796B",
                      }}
                    >
                      {t("ID", "आयडी")}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "1rem",
                      }}
                    >
                      {t("Name", "नाव")}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginatedFarmers.map((farmer, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        backgroundColor:
                          index % 2 === 0 ? "#E0F2F1" : "#FFFFFF",
                        "&:hover": {
                          backgroundColor: "#B2DFDB",
                          transition: "0.3s",
                        },
                      }}
                    >
                      <TableCell
                        align="center"
                        sx={{
                          fontWeight: 600,
                          color: "#00695C",
                          borderRight: "1px solid #B2DFDB",
                        }}
                      >
                        {formatNumber(
                          farmer.id ||
                            farmer._id ||
                            page * rowsPerPage + index + 1
                        )}
                      </TableCell>
                      <TableCell
                        align="center"
                        sx={{
                          color: "#455A64",
                          fontWeight: 500,
                        }}
                      >
                        {farmer.username || "N/A"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination */}
            <TablePagination
              component="div"
              count={farmers.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              rowsPerPageOptions={[10]}
              sx={{
                mt: 1,
                color: "#00364dff",
                fontWeight: "bold",
                "& .MuiTablePagination-displayedRows": {
                  fontWeight: 600,
                },
              }}
            />
          </>
        ) : (
          <Typography
            variant="body1"
            sx={{ color: "#757575", textAlign: "center", mt: 2 }}
          >
            No farmers found.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
