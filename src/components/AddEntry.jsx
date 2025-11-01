import React, { useState, useEffect } from "react"; // ✅ useState & useEffect
import {
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
  Box,
  TextField,
  Autocomplete,
} from "@mui/material";

// ✅ MUI Date Picker imports
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import adminAPI from "../services/adminApi"; // make sure this path is correct
import { useLanguage } from "../context/LanguageContext";
export default function AddEntryForm({ form, setForm, addEntry, isMobile }) {
  const [farmerList, setFarmerList] = useState([]);
  const [selectedFarmerName, setSelectedFarmerName] = useState("");
  const { t } = useLanguage();
  useEffect(() => {
    fetchFarmers();
  }, []);

  const fetchFarmers = async () => {
    try {
      const res = await adminAPI.get("/users");
      console.log(res.data);
      setFarmerList(res.data);

      // ✅ Set common dairy code in your form state (assuming you have setForm)
      if (res.data.length > 0) {
        setForm((prev) => ({
          ...prev,
          dairyCode: res.data[0].dairyCode, // All have D001
        }));
      }
    } catch (err) {
      console.error("Error fetching farmers:", err);
    }
  };
  console.log(farmerList);

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 4 } }}>
      {/* Date + Shift + Type */}
      <Box
        sx={{
          borderRadius: 2,
          border: "2px solid #eee",
          p: { xs: 1, sm: 2 },
          mb: 2,
        }}
      >
        <Grid container spacing={1}>
          {/* Date */}
          <Grid item xs={12} sm={4}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                value={form.date}
                onChange={(newValue) => setForm({ ...form, date: newValue })}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Date"
                    size="small"
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-input, & .MuiOutlinedInput-input": {
                        fontSize: "0.4rem", // ✅ reduce selected date text size
                        textAlign: "center",
                        padding: "3px 5px",
                      },
                      "& .MuiInputLabel-root": {
                        fontSize: "0.3rem", // ✅ label text size
                      },
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        height: 25, // ✅ controls field height
                      },
                      "& .MuiSvgIcon-root": {
                        fontSize: "1rem", // ✅ smaller calendar icon
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </Grid>
          {/* Shift */}
          <Grid item xs={6} sm={4}>
            <FormControl
              fullWidth
              size="small"
              sx={{
                minWidth: 150, // default
                "@media (max-width:375px)": {
                  minWidth: 130, // smaller than 375px
                },
              }}
            >
              <InputLabel sx={{ fontSize: 11 }}>
                {t("Shift", "पाळी")}
              </InputLabel>
              <Select
                value={form.shift}
                onChange={(e) => setForm({ ...form, shift: e.target.value })}
                MenuProps={{
                  PaperProps: {
                    sx: { zIndex: 1500 }, // ensures it stays above DatePicker
                  },
                }}
                onOpen={(e) => e.stopPropagation()} // stop accidental opening
              >
                <MenuItem value="morning" sx={{ fontSize: 11 }}>
                  {t("Morning", "सकाळ")}
                </MenuItem>
                <MenuItem value="evening" sx={{ fontSize: 11 }}>
                  {t("Evening", "संध्याकाळ")}
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>

          {/* Type */}
          <Grid item xs={6} sm={4}>
            <FormControl
              fullWidth
              size="small"
              sx={{
                minWidth: 163, // default
                "@media (max-width:375px)": {
                  minWidth: 130, // smaller than 375px
                },
              }}
            >
              <InputLabel sx={{ fontSize: 11 }}>
                {t("Type", "दूधाचा प्रकार")}
              </InputLabel>
              <Select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                MenuProps={{
                  PaperProps: {
                    sx: { zIndex: 1500 },
                  },
                }}
                onOpen={(e) => e.stopPropagation()}
              >
                <MenuItem value="cow milk" sx={{ fontSize: 11 }}>
                  {t("Cow Milk", "गायचं दूध")}
                </MenuItem>
                <MenuItem value="buffalo milk" sx={{ fontSize: 11 }}>
                  {t("Buffalo Milk", "म्हशीचं दूध")}
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Box>
      {/* Dairy & Farmer - responsive layout */}
      <Box
        sx={{
          borderRadius: 2,
          border: "2px solid #eee",
          p: { xs: 1, sm: 2 },
          mb: 2,
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={12} sm={6}>
            <TextField
              label={t("Dairy Code", "दूधसंघ कोड")}
              size="small"
              value={form.dairyCode || ""}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                minWidth: 320,
                "@media (max-width:375px)": {
                  minWidth: 270,
                },
              }}
              InputProps={{
                readOnly: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Autocomplete
              options={farmerList}
              getOptionLabel={(option) => `${option.id} - ${option.username}`}
              value={
                form.farmerId
                  ? farmerList.find((f) => f.id === form.farmerId)
                  : null
              }
              onChange={(e, newValue) => {
                setForm({ ...form, farmerId: newValue ? newValue.id : "" });
                setSelectedFarmerName(newValue ? newValue.username : "");
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label={t("Farmer", "शेतकरी")}
                  size="small"
                  InputLabelProps={{ style: { fontSize: 12 } }}
                  sx={{
                    minWidth: 320, // default
                    "@media (max-width:375px)": {
                      minWidth: 270, // smaller than 375px
                    },
                  }}
                />
              )}
            />
          </Grid>
          {selectedFarmerName && (
            <Grid item xs={12}>
              <Typography variant="body2" sx={{ fontSize: 11 }}>
                {t("Farmer Name", "शेतकऱ्याचं नाव")}: {selectedFarmerName}
              </Typography>
            </Grid>
          )}
        </Grid>
      </Box>
      <Box
        sx={{
          borderRadius: 2,
          border: "2px solid #eee",
          boxShadow: 1,
          p: { xs: 1, sm: 2 },
          mb: 2,
        }}
      >
        <Grid container spacing={1}>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("Milk (Ltr)", "दूध (लिटर)")}
              type="number"
              size="small"
              value={form.milkLtr || ""}
              onChange={(e) => {
                const value = e.target.value;
                setForm({
                  ...form,
                  milkLtr: value,
                  milkKg: value ? (parseFloat(value) * 1.03).toFixed(2) : "",
                });
              }}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("Milk (Kg)", "दूध (किलो)")}
              type="number"
              size="small"
              value={form.milkKg || ""}
              onChange={(e) => {
                const value = e.target.value;
                setForm({
                  ...form,
                  milkKg: value,
                  milkLtr: value ? (parseFloat(value) / 1.03).toFixed(2) : "",
                });
              }}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("Fat", "चरबी")}
              type="number"
              size="small"
              value={form.fat || ""}
              onChange={(e) => setForm({ ...form, fat: e.target.value })}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("SNF", "एसएनएफ")}
              type="number"
              size="small"
              value={form.snf || ""}
              onChange={(e) => setForm({ ...form, snf: e.target.value })}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("CVAS/BVAS", "सीव्हीएएस/बीव्हीएएस")}
              type="number"
              size="small"
              value={form.vas || ""}
              onChange={(e) => setForm({ ...form, vas: e.target.value })}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("Rate", "दर (₹)")}
              type="number"
              size="small"
              value={form.rate || ""}
              onChange={(e) => setForm({ ...form, rate: e.target.value })}
              InputLabelProps={{ style: { fontSize: 11 } }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
          <Grid item xs={6} sm={6} md={3} lg={2.4}>
            <TextField
              label={t("Total Amount", "एकूण रक्कम")}
              type="number"
              size="small"
              value={
                form.milkLtr && form.rate
                  ? (parseFloat(form.milkLtr) * parseFloat(form.rate)).toFixed(
                      2
                    )
                  : ""
              }
              InputLabelProps={{ style: { fontSize: 11 } }}
              InputProps={{ readOnly: true }}
              sx={{
                width: "100%",
                maxWidth: { xs: 100, sm: 120, md: 140, lg: 160 },
                minWidth: { xs: 40, sm: 60 },
              }}
            />
          </Grid>
        </Grid>
      </Box>
      <Box
        sx={{
          p: { xs: 1, sm: 2 },
          mb: 2,
          maxWidth: { xs: "100%", sm: 300, md: 400 }, // limit desktop width
          mx: "auto", // center button on desktop
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={addEntry}
          size="small"
          fullWidth
          sx={{
            fontWeight: 600,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {t("Add Entry", "नोंद जोडा")}
        </Button>
      </Box>
    </Box>
  );
}
