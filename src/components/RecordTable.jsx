// src/components/RecordsTable.jsx
import React, { useState, useMemo } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TextField,
  Button,
  Pagination,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
} from "@mui/material";
import { useLanguage } from "../context/LanguageContext";

export default function RecordsTable({ entries, itemsPerPage = 10 }) {
  const [page, setPage] = useState(1);
  const [searchDate, setSearchDate] = useState("");
  const [shiftFilters, setShiftFilters] = useState({
    morning: false,
    evening: false,
  });
  const [typeFilters, setTypeFilters] = useState({
    cow: false,
    buffalo: false,
  });

  const { language, t, formatNumber } = useLanguage();

  // Filter entries by date, shift, and type
  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const entryDate = new Date(entry.date).toISOString().split("T")[0];

      const dateMatch = searchDate ? entryDate === searchDate : true;

      const shiftMatch =
        !Object.values(shiftFilters).some(Boolean) ||
        shiftFilters[entry.shift?.toLowerCase()] === true;

      const typeMatch =
        !Object.values(typeFilters).some(Boolean) ||
        typeFilters[entry.type?.toLowerCase()] === true;

      return dateMatch && shiftMatch && typeMatch;
    });
  }, [entries, searchDate, shiftFilters, typeFilters]);

  const totalPages = Math.ceil(filteredEntries.length / itemsPerPage);

  const handleChange = (event, value) => setPage(value);

  const paginatedEntries = filteredEntries.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleClearSearch = () => {
    setSearchDate("");
    setShiftFilters({ morning: false, evening: false });
    setTypeFilters({ cow: false, buffalo: false });
    setPage(1);
  };

  // Calculate totals
  const totals = useMemo(() => {
    return filteredEntries.reduce(
      (acc, entry) => {
        acc.milkLtr += Number(entry.milkLtr) || 0;
        acc.milkInKg += Number(entry.milkInKg) || 0;
        acc.fat += Number(entry.fat) || 0;
        acc.snf += Number(entry.snf) || 0;
        acc.vas += Number(entry.vas) || 0;
        acc.rate += Number(entry.rate) || 0;
        acc.totalAmount +=
          (Number(entry.milkLtr) || 0) * (Number(entry.rate) || 0);
        return acc;
      },
      {
        milkLtr: 0,
        milkInKg: 0,
        fat: 0,
        snf: 0,
        vas: 0,
        rate: 0,
        totalAmount: 0,
      }
    );
  }, [filteredEntries]);

  return (
    <Box sx={{ mt: 3 }}>
      {/* Search & Filters */}

      <Box
        sx={{
          mb: 2,
          p: 2,
          background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
          borderRadius: 3,
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        <Grid container spacing={2}>
          {/* Row 1: Date Filter */}
          <Grid item xs={12}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                mb: 0.5,
                color: "#1565c0",
              }}
            >
              {t("Filter by Date", "दिनांकानुसार शोधा")}
            </Typography>
            <TextField
              type="date"
              size="small"
              value={searchDate}
              onChange={(e) => {
                setSearchDate(e.target.value);
                setPage(1);
              }}
              InputLabelProps={{ shrink: true }}
              sx={{
                width: "100%",
                backgroundColor: "#fff",
                borderRadius: 2,
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "#90caf9" },
                  "&:hover fieldset": { borderColor: "#1976d2" },
                },
                "& input": {
                  fontSize: "0.8rem",
                  py: 0.7,
                },
              }}
            />
          </Grid>

          {/* Row 2: Shift and Type Filters Side by Side */}
          <Grid item xs={12}>
            <Grid container spacing={2}>
              {/* Shift Filters */}
              <Grid item xs={6}>
                <Box
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    border: "1px solid #e0e0e0",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#1976d2",
                      mb: 0.5,
                    }}
                  >
                    {t("Shift", "पाळी")}
                  </Typography>
                  <FormGroup sx={{ gap: 0.5 }}>
                    {["morning", "evening"].map((shift) => (
                      <FormControlLabel
                        key={shift}
                        control={
                          <Checkbox
                            size="small"
                            sx={{
                              color: "#64b5f6",
                              "&.Mui-checked": { color: "#1976d2" },
                            }}
                            checked={shiftFilters[shift]}
                            onChange={() =>
                              setShiftFilters((prev) => ({
                                ...prev,
                                [shift]: !prev[shift],
                              }))
                            }
                          />
                        }
                        label={
                          <Typography sx={{ fontSize: 11 }}>
                            {t(
                              shift === "morning" ? "Morning" : "Evening",
                              shift === "morning" ? "सकाळ" : "संध्याकाळ"
                            )}
                          </Typography>
                        }
                      />
                    ))}
                  </FormGroup>
                </Box>
              </Grid>

              {/* Type Filters */}
              <Grid item xs={6}>
                <Box
                  sx={{
                    p: 1,
                    borderRadius: 2,
                    backgroundColor: "#fff",
                    border: "1px solid #e0e0e0",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#1976d2",
                      mb: 0.5,
                    }}
                  >
                    {t("Type", "प्रकार")}
                  </Typography>
                  <FormGroup sx={{ gap: 0.5 }}>
                    {["cow milk", "buffalo milk"].map((type) => (
                      <FormControlLabel
                        key={type}
                        control={
                          <Checkbox
                            size="small"
                            sx={{
                              color: "#64b5f6",
                              "&.Mui-checked": { color: "#1976d2" },
                            }}
                            checked={typeFilters[type]}
                            onChange={() =>
                              setTypeFilters((prev) => ({
                                ...prev,
                                [type]: !prev[type],
                              }))
                            }
                          />
                        }
                        label={
                          <Typography sx={{ fontSize: 11 }}>
                            {t(
                              type === "cow milk" ? "cow Milk" : "buffalo Milk",
                              type === "cow milk" ? "गायचं दूध" : "म्हशीचं दूध"
                            )}
                          </Typography>
                        }
                      />
                    ))}
                  </FormGroup>
                </Box>
              </Grid>
            </Grid>
          </Grid>

          {/* Row 3: Clear Button */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              onClick={handleClearSearch}
              size="small"
              sx={{
                height: 32,
                width: "100%",
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "none",
                background: "linear-gradient(90deg, #1976d2, #64b5f6)",
                color: "#fff",
                "&:hover": {
                  background: "linear-gradient(90deg, #1565c0, #42a5f5)",
                },
                borderRadius: 2,
                boxShadow: "0 2px 5px rgba(25,118,210,0.3)",
              }}
            >
              {t("Clear Filters", "फिल्टर साफ करा")}
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Table */}
      {paginatedEntries.length > 0 ? (
        <TableContainer component={Paper} sx={{ border: "1px solid #ccc" }}>
          <Table
            sx={{
              "& th, & td": {
                border: "1px solid #ddd",
                fontSize: "0.75rem",
                padding: "6px 10px",
              },
              "& th": {
                backgroundColor: "#e3f2fd",
                fontWeight: 600,
                color: "#1565c0",
              },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell>{t("Date", "तारीख")}</TableCell>
                <TableCell>{t("Code", "कोड")}</TableCell>
                <TableCell>{t("FCode", "शे.कोड")}</TableCell>
                <TableCell>{t("Shift", "पाळी")}</TableCell>
                <TableCell>{t("Type", "प्रकार")}</TableCell>
                <TableCell>{t("Milk (Ltr)", "दूध (लिटर)")}</TableCell>
                <TableCell>{t("Milk (Kg)", "दूध (किलो)")}</TableCell>
                <TableCell>{t("Fat", "फॅट")}</TableCell>
                <TableCell>{t("SNF", "एसएनएफ")}</TableCell>
                <TableCell>{t("CVas/BVas", "सीव्हॅस/बीव्हॅस")}</TableCell>
                <TableCell>{t("Rate (₹)", "दर (₹)")}</TableCell>
                <TableCell align="right" sx={{ color: "#2e7d32" }}>
                  {t("Total (₹)", "एकूण (₹)")}
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedEntries.map((entry) => (
                <TableRow key={entry.id} hover>
                  <TableCell>
                    {new Date(entry.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{formatNumber(entry.dairyId || "—")}</TableCell>
                  <TableCell>{formatNumber(entry.farmerId || "—")}</TableCell>
                  <TableCell>
                    {" "}
                    {t(
                      entry.shift === "morning"
                        ? "Morning"
                        : entry.shift === "evening"
                        ? "Evening"
                        : "—",
                      entry.shift === "morning"
                        ? "सकाळ"
                        : entry.shift === "evening"
                        ? "संध्याकाळ"
                        : "—"
                    )}
                  </TableCell>
                  <TableCell>
                    {t(
                      entry.type === "cow milk"
                        ? "Cow Milk"
                        : entry.type === "buffalo milk"
                        ? "Buffalo Milk"
                        : "—",
                      entry.type === "cow milk"
                        ? "गायचं दूध"
                        : entry.type === "buffalo milk"
                        ? "म्हशीचं दूध"
                        : "—"
                    )}
                  </TableCell>
                  <TableCell>{formatNumber(entry.milkLtr || 0)}</TableCell>
                  <TableCell>{formatNumber(entry.milkInKg || 0)}</TableCell>
                  <TableCell>{formatNumber(entry.fat || 0)}</TableCell>
                  <TableCell>{formatNumber(entry.snf || 0)}</TableCell>
                  <TableCell>{formatNumber(entry.vas || 0)}</TableCell>
                  <TableCell>{formatNumber(entry.rate || 0)}</TableCell>
                  <TableCell align="right">
                    {entry.milkLtr && entry.rate
                      ? formatNumber((entry.milkLtr * entry.rate).toFixed(2))
                      : "0.00"}
                  </TableCell>
                </TableRow>
              ))}

              {/* Totals Row */}
              <TableRow sx={{ backgroundColor: "#f1f8e9", fontWeight: 600 }}>
                <TableCell colSpan={5} align="center">
                  {t("Total", "एकूण")}
                </TableCell>
                <TableCell>{formatNumber(totals.milkLtr.toFixed(2))}</TableCell>
                <TableCell>
                  {formatNumber(totals.milkInKg.toFixed(2))}
                </TableCell>
                <TableCell>{formatNumber(totals.fat.toFixed(2))}</TableCell>
                <TableCell>{formatNumber(totals.snf.toFixed(2))}</TableCell>
                <TableCell>{formatNumber(totals.vas.toFixed(2))}</TableCell>
                <TableCell>{formatNumber(totals.rate.toFixed(2))}</TableCell>
                <TableCell align="right">
                  {formatNumber(totals.totalAmount.toFixed(2))}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 2, color: "#999" }}
        >
          {t("No entries found", "नोंदी आढळल्या नाहीत")}
        </Typography>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handleChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}
