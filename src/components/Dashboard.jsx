// src/components/DashboardCards.jsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import ListAltIcon from "@mui/icons-material/ListAlt";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function DashboardCards() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const { t } = useLanguage();

  const cards = [
    {
      label: t("Add Entries", "नोंदी जोडा"),
      color: "primary.main",
      icon: <AddCircleOutlineIcon sx={{ fontSize: isMobile ? 30 : 40 }} />,
      path: "/admin/add",
    },
    {
      label: t("Records", "नोंदी"),
      color: "secondary.main",
      icon: <ListAltIcon sx={{ fontSize: isMobile ? 30 : 40 }} />,
      path: "/admin/records",
    },
  ];

  return (
    <Stack
      direction="row"
      spacing={isMobile ? 4 : 5}
      justifyContent="center"
      alignItems={isMobile ? "center" : "center"}
      flexWrap="wrap"
    >
      {cards.map((c) => (
        <Card
          key={c.label}
          sx={{
            width: isMobile ? 110 : 140,
            height: isMobile ? 110 : 140,
            bgcolor: c.color,
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 3,
            boxShadow: 3,
            "&:hover": { boxShadow: 8, cursor: "pointer" },
            m: isMobile ? 0.5 : 1,
          }}
          onClick={() => navigate(c.path)}
        >
          <CardContent
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 1,
            }}
          >
            {c.icon}
            <Typography
              variant={isMobile ? "body2" : "subtitle1"}
              mt={1}
              fontWeight={600}
              fontFamily="'Poppins', sans-serif"
              textAlign="center"
            >
              {c.label}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
