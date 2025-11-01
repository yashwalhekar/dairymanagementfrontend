import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import API from "../services/api";
import { useLanguage } from "../context/LanguageContext";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const{language,t,formatNumber} = useLanguage()

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { username, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("userId", res.data.userId);

      setUser({ role: res.data.role, userId: res.data.userId });

      if (res.data.role === "admin") navigate("/admin");
      else if (res.data.role === "farmer") navigate("/farmer");
    } catch (err) {
      console.error("Login error:", err);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6EC1E4, #A0D8B3)",
        padding: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: isMobile ? "85%" : "360px",
          padding: 3,
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography
          variant={isMobile ? "h6" : "h5"}
          fontWeight="bold"
          color="primary"
          gutterBottom
        >
          Welcome👋
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, fontSize: isMobile ? "0.85rem" : "0.95rem" }}
        >
          Please login to your account
        </Typography>

        <TextField
          fullWidth
          label="Username"
          variant="outlined"
          size="small"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          sx={{
            mb: 2,
            "& .MuiInputBase-root": { height: 40 }, // reduce height
            "& .MuiInputLabel-root": { fontSize: "0.85rem" },
          }}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          size="small"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{
            mb: 3,
            "& .MuiInputBase-root": { height: 40 },
            "& .MuiInputLabel-root": { fontSize: "0.85rem" },
          }}
        />

        <Button
          fullWidth
          variant="contained"
          color="primary"
          size="small"
          sx={{
            fontWeight: "bold",
            fontSize: "0.9rem",
            borderRadius: 3,
            "& .MuiInputBase-root": { height: 40 },
            "& .MuiInputLabel-root": { fontSize: "0.85rem" },

            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#1976d2",
              transform: "scale(1.03)",
            },
          }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 2,
            fontSize: "0.8rem",
          }}
        >
          Forgot your password?{" "}
          <Typography
            component="span"
            color="primary"
            sx={{ fontWeight: "bold", cursor: "pointer" }}
          >
            Reset here
          </Typography>
        </Typography>
      </Paper>
    </Box>
  );
}
