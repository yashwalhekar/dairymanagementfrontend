import React from "react";
import {
  Box,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Autocomplete,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

export default function AddEntryFormMobile({
  form,
  setForm,
  addEntry,
  dairyList,
  farmerList,
  selectedFarmerName,
  setSelectedFarmerName,
}) {
  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              value={form.date}
              onChange={(newValue) => setForm({ ...form, date: newValue })}
              renderInput={(params) => (
                <TextField {...params} label="Date" size="small" fullWidth />
              )}
            />
          </LocalizationProvider>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth size="small">
            <InputLabel>Shift</InputLabel>
            <Select
              value={form.shift}
              onChange={(e) => setForm({ ...form, shift: e.target.value })}
            >
              <MenuItem value="morning">Morning</MenuItem>
              <MenuItem value="evening">Evening</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={6}>
          <FormControl fullWidth size="small">
            <InputLabel>Type</InputLabel>
            <Select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <MenuItem value="cow milk">Cow</MenuItem>
              <MenuItem value="buffalo milk">Buffalo</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Autocomplete
            options={dairyList}
            getOptionLabel={(option) => `${option.id} - ${option.name}`}
            value={
              form.dairyId ? dairyList.find((d) => d.id === form.dairyId) : null
            }
            onChange={(e, newValue) =>
              setForm({ ...form, dairyId: newValue ? newValue.id : "" })
            }
            renderInput={(params) => (
              <TextField {...params} label="Dairy" size="small" fullWidth />
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Autocomplete
            options={farmerList}
            getOptionLabel={(option) => `${option.id} - ${option.name}`}
            value={
              form.farmerId
                ? farmerList.find((f) => f.id === form.farmerId)
                : null
            }
            onChange={(e, newValue) => {
              setForm({ ...form, farmerId: newValue ? newValue.id : "" });
              setSelectedFarmerName(newValue ? newValue.name : "");
            }}
            renderInput={(params) => (
              <TextField {...params} label="Farmer" size="small" fullWidth />
            )}
          />
        </Grid>

        {selectedFarmerName && (
          <Grid item xs={12}>
            <Typography variant="body2">
              Farmer Name: {selectedFarmerName}
            </Typography>
          </Grid>
        )}

        <Grid item xs={6}>
          <TextField
            label="Milk (Ltr)"
            type="number"
            size="small"
            value={form.milkLtr || ""}
            onChange={(e) => setForm({ ...form, milkLtr: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Milk (KG)"
            type="number"
            size="small"
            value={form.milkKg || ""}
            onChange={(e) => setForm({ ...form, milkKg: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            label="Fat"
            type="number"
            size="small"
            value={form.fat || ""}
            onChange={(e) => setForm({ ...form, fat: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            label="SNF"
            type="number"
            size="small"
            value={form.snf || ""}
            onChange={(e) => setForm({ ...form, snf: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            label="VAS"
            type="number"
            size="small"
            value={form.vas || ""}
            onChange={(e) => setForm({ ...form, vas: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Rate"
            type="number"
            size="small"
            value={form.rate || ""}
            onChange={(e) => setForm({ ...form, rate: e.target.value })}
            fullWidth
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            label="Total Amount"
            type="number"
            size="small"
            value={
              form.milkLtr && form.rate
                ? (parseFloat(form.milkLtr) * parseFloat(form.rate)).toFixed(2)
                : ""
            }
            InputProps={{ readOnly: true }}
            fullWidth
          />
        </Grid>

        <Grid item xs={12}>
          <Button variant="contained" fullWidth onClick={addEntry}>
            Add Entry
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
