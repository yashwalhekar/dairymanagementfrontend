import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  Switch,
  FormControlLabel,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import GTranslateIcon from "@mui/icons-material/GTranslate";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext"; // ✅ import context

export default function CommonAppBar({ role, title }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { language, toggleLanguage } = useLanguage();

  const t = (en, mr) => (language === "en" ? en : mr);

  const menuItems =
    role === "admin"
      ? [
          {
            label: t("Dashboard", "डॅशबोर्ड"),
            path: "/admin",
            icon: <DashboardIcon />,
          },
          {
            label: t("Add Entries", "नोंदी जोडा"),
            path: "/admin/add",
            icon: <AddCircleIcon />,
          },
          {
            label: t("Records", "नोंदी"),
            path: "/admin/records",
            icon: <ReceiptLongIcon />,
          },
        ]
      : [
          {
            label: t("Home", "मुख्यपृष्ठ"),
            path: "/farmer",
            icon: <HomeIcon />,
          },
          {
            label: t("My Milk Entries", "माझ्या दूध नोंदी"),
            path: "/farmer/records",
            icon: <ReceiptLongIcon />,
          },
          {
            label: t("Profile", "प्रोफाइल"),
            path: "/farmer/profile",
            icon: <PersonIcon />,
          },
        ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const drawerBg =
    role === "admin"
      ? "linear-gradient(135deg, #049FCA 0%, #006699 100%)"
      : "linear-gradient(135deg, #1976d2 0%, #004ba0 100%)";

  return (
    <>
      <AppBar
        position="static"
        sx={{ bgcolor: role === "admin" ? "#049FCA" : "primary.main" }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontFamily: "sans-serif", fontWeight: "bold" }}
          >
            {title ||
              (role === "admin"
                ? t("My Dairy", "माझी डेअरी")
                : t("Home", "मुख्यपृष्ठ"))}
          </Typography>

          {/* 🌐 Language Switch (Desktop) */}
          {!isMobile && (
            <Box display="flex" alignItems="center" sx={{ mr: 2 }}>
              <IconButton color="inherit" onClick={toggleLanguage}>
                <GTranslateIcon />
              </IconButton>
              <Typography variant="body2">
                {language === "en" ? "English" : "मराठी"}
              </Typography>
            </Box>
          )}

          {/* Menu (Desktop) */}
          {!isMobile && (
            <Box>
              {menuItems.map((item) => (
                <Button
                  key={item.label}
                  color="inherit"
                  onClick={() => navigate(item.path)}
                  sx={{ textTransform: "none" }}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{ textTransform: "none" }}
              >
                {t("Logout", "बाहेर पडा")}
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* 📱 Drawer (Mobile) */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            borderTopRightRadius: 12,
            borderBottomRightRadius: 12,
            boxShadow: 5,
          },
        }}
      >
        <Box
          sx={{
            p: 3,
            background: drawerBg,
            color: "#fff",
            textAlign: "center",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {role === "admin"
              ? t("Admin Panel", "प्रशासक पॅनेल")
              : t("Farmer Panel", "शेतकरी पॅनेल")}
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            {t("My Dairy System", "माझी डेअरी प्रणाली")}
          </Typography>

          {/* 🌐 Language Switch (Mobile) */}
          <Box sx={{ mt: 2 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={language === "mr"}
                  onChange={toggleLanguage}
                  color="default"
                />
              }
              label={
                <Typography sx={{ color: "#fff" }}>
                  {language === "en" ? "English" : "मराठी"}
                </Typography>
              }
            />
          </Box>
        </Box>

        <List sx={{ py: 1 }}>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.label}
              onClick={() => {
                navigate(item.path);
                setDrawerOpen(false);
              }}
              sx={{
                borderRadius: 2,
                my: 0.5,
                px: 2,
                "&:hover": {
                  bgcolor: role === "admin" ? "#E0F7FA" : "#E3F2FD",
                },
              }}
            >
              <ListItemIcon
                sx={{ color: role === "admin" ? "#049FCA" : "#1976d2" }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ my: 1 }} />

        <List>
          <ListItemButton
            onClick={() => {
              handleLogout();
              setDrawerOpen(false);
            }}
            sx={{
              borderRadius: 2,
              mx: 1,
              my: 0.5,
              "&:hover": { bgcolor: "#ffebee" },
            }}
          >
            <ListItemIcon sx={{ color: "#d32f2f" }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary={t("Logout", "बाहेर पडा")} />
          </ListItemButton>
        </List>
      </Drawer>
    </>
  );
}
