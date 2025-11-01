import React, { useState, useEffect } from "react";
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
} from "@mui/material";
import CommonAppBar from "../components/CommonAppbar";
import AddEntryForm from "../components/AddEntry";
import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

export default function AddEntryPage() {
  const initialForm = {
    date: new Date(),
    shift: "",
    type: "",
    dairyCode: "",
    farmerId: "",
    milkLtr: "",
    milkKg: "",
    fat: "",
    snf: "",
    vas: "",
    rate: "",
  };

  const [form, setForm] = useState(initialForm);
  const [entries, setEntries] = useState([]);
  console.log(entries);

  const { t, formatNumber } = useLanguage();

  // ✅ Fetch latest 5 entries
  const fetchEntries = async () => {
    try {
      const res = await API.get("/milk");
      const data = res.data || [];
      const latest = data
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
      setEntries(latest);
    } catch (err) {
      console.error("Error fetching entries:", err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  // ✅ Add Entry
  const addEntry = async () => {
    console.log(form);

    try {
      // Check required fields properly
      if (
        !form.shift ||
        !form.type ||
        !form.dairyCode ||
        !form.farmerId ||
        (!form.milkLtr && !form.milkKg) ||
        !form.rate
      ) {
        alert(
          t("Please fill all required fields!", "कृपया सर्व आवश्यक फील्ड भरा!")
        );
        return;
      }

      // Make sure milkLtr and milkKg are numbers
      const payload = {
        ...form,
        milkLtr: parseFloat(form.milkLtr) || 0,
        milkInKg: parseFloat(form.milkKg) || 0,
        rate: parseFloat(form.rate) || 0,
        fat: parseFloat(form.fat) || 0,
        snf: parseFloat(form.snf) || 0,
        vas: parseFloat(form.vas) || 0,
      };

      const res = await API.post("/milk/add", payload);

      if (res.status === 200 || res.status === 201) {
        alert(t("Entry added successfully!", "नोंद यशस्वीपणे जोडली गेली!"));
        setForm(initialForm);
        fetchEntries();
      } else {
        alert(t("Failed to add entry!", "नोंद जोडण्यात अयशस्वी!"));
      }
    } catch (err) {
      console.error("Error adding entry:", err.response?.data || err.message);
      alert(t("Error while adding entry!", "नोंद जोडताना त्रुटी आली!"));
    }
  };

  return (
    <>
      <CommonAppBar role="admin" title="Add Milk Entry" />
      <Box sx={{ px: { xs: 1, md: 6 }, py: 1 }}>
        {/* ✅ Add Entry Form */}
        <AddEntryForm form={form} setForm={setForm} addEntry={addEntry} />

        {/* ✅ Table of Latest Entries */}
        <Box sx={{ mt: 3 }}>
          {entries.length > 0 ? (
            <TableContainer
              component={Paper}
              sx={{
                borderRadius: 2,
                boxShadow: 3,
                overflowX: "auto",
              }}
            >
              <Table
                sx={{
                  border: "1px solid #ccc",
                  "& th, & td": {
                    border: "1px solid #ddd",
                    fontSize: "0.75rem", // smaller font size
                    padding: "6px 10px", // tighter spacing
                  },
                  "& th": {
                    backgroundColor: "#e3f2fd",
                    fontWeight: 600,
                    color: "#1565c0",
                  },
                }}
              >
                <TableHead sx={{ backgroundColor: "#e3f2fd", fontSize: 10 }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Date", "तारीख")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Code", "कोड")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Fcode", "शेतकरी कोड")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Shift", "पाळी")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Type", "प्रकार")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Milk (Ltr)", "दूध (लिटर)")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Milk (KG)", "दूध (किलो)")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Fat", "फॅट")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("SNF", "एस.एन.एफ.")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("CVAS/BVAS", "सीव्हीएएस/बीव्हीएएस")}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>
                      {t("Rate (₹)", "दर (₹)")}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ fontWeight: 600, color: "#2e7d32" }}
                    >
                      {t("Total (₹)", "एकूण (₹)")}
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {entries.map((entry) => (
                    <TableRow
                      key={entry.id}
                      hover
                      sx={{
                        "&:hover": { backgroundColor: "#f9f9f9" },
                      }}
                    >
                      <TableCell>
                        {new Date(entry.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {formatNumber(entry.dairyCode || "—")}
                      </TableCell>
                      <TableCell>
                        {formatNumber(entry.farmerId || "—")}
                      </TableCell>
                      <TableCell>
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
                      <TableCell>
                        {formatNumber(entry.milkLtr || "—")}
                      </TableCell>
                      <TableCell>
                        {formatNumber(entry.milkInKg || "—")}
                      </TableCell>
                      <TableCell>{formatNumber(entry.fat || "—")}</TableCell>
                      <TableCell>{formatNumber(entry.snf || "—")}</TableCell>
                      <TableCell>{formatNumber(entry.vas || "—")}</TableCell>
                      <TableCell>{formatNumber(entry.rate || "—")}</TableCell>
                      <TableCell align="right">
                        {entry.milkLtr && entry.rate
                          ? formatNumber(
                              (entry.milkLtr * entry.rate).toFixed(2)
                            )
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography
              variant="body2"
              align="center"
              sx={{ color: "#999", mt: 2 }}
            >
              c No entries found
            </Typography>
          )}
        </Box>
      </Box>
    </>
  );
}
