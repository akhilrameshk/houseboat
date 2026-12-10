"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, Container, Stack, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import DirectionsBoatIcon from "@mui/icons-material/DirectionsBoat";
import PhotoLibraryIcon from "@mui/icons-material/PhotoLibrary";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import type { SettingsDTO } from "@/types";

const NAV: [string, string][] = [
  ["Boats", "/houseboats"],
  ["Gallery", "/gallery"],
  ["Services", "/services"],
  ["About Us", "/about-us"],
  ["Contact Us", "/contact-us"],
];

// 15 SEO & Service Links split into 3 columns of 5 links each (5 + 5 + 5 = 15)
const SERVICE_COLUMNS: { title: string; items: [string, string][] }[] = [
  {
    title: "Houseboats & Cruises",
    items: [
      ["Best Houseboats in Alleppey", "/best-houseboat-in-alleppey"],
      ["Best Cruise in Alappuzha", "/best-cruise-in-alappuzha"],
      ["Alleppey Houseboat Packages", "/alleppey-houseboat-packages"],
      ["Luxury Houseboat Alleppey", "/luxury-houseboat-alleppey"],
      ["Premium & Deluxe Houseboats", "/premium-deluxe-normal-houseboat-alleppey"],
    ],
  },
  {
    title: "Rooms & Stays",
    items: [
      ["1 to 14 Bedroom Houseboats", "/1-to-14-room-houseboats-alleppey"],
      ["Day Cruise Houseboat Alleppey", "/day-cruise-alleppey"],
      ["Overnight Houseboat Stay", "/overnight-houseboat-stay-alleppey"],
      ["Honeymoon & Family Houseboats", "/alleppey-honeymoon-houseboat"],
      ["Kumarakom Houseboat Cruise", "/best-houseboat-in-kumarakom"],
    ],
  },
  {
    title: "Activities & Tours",
    items: [
      ["Best Shikara Boat Alleppey", "/shikara-boat-ride-alleppey"],
      ["Best Kayaking in Alleppey", "/kayaking-alleppey"],
      ["Best Village Tour Alleppey", "/village-tour-alleppey"],
      ["Speed Boat Ride Alleppey", "/speed-boat-ride-alleppey"],
      ["Alleppey & Kumarakom Tours", "/alleppey-backwater-tour"],
    ],
  },
];

const linkSx = {
  color: "#CFE3EA",
  textDecoration: "none",
  transition: "color 0.2s ease",
  "&:hover": { color: "#F6E2B3" },
};

export default function SiteFooter({ settings }: { settings: SettingsDTO }) {
  const pathname = usePathname();

  const mobileNavItems = [
    { label: "Home", href: "/", icon: <HomeIcon fontSize="small" /> },
    {
      label: "Boats",
      href: "/houseboats",
      icon: <DirectionsBoatIcon fontSize="small" />,
    },
    {
      label: "Gallery",
      href: "/gallery",
      icon: <PhotoLibraryIcon fontSize="small" />,
    },
    {
      label: "Services",
      href: "/services",
      icon: <DesignServicesIcon fontSize="small" />,
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#04385B",
        color: "#CFE3EA",
        mt: 9,
        pb: { xs: 8, md: 0 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          py: 6,
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "0.85fr repeat(3, 1.25fr)",
          },
          gap: 4,
          alignItems: "start",
        }}
      >
        {/* COLUMN 1: Explore */}
        <Stack spacing={1.2} component="nav" aria-label="Explore Navigation">
          <Typography
            fontWeight={700}
            color="#fff"
            sx={{ mb: 0.5, fontSize: 16 }}
          >
            Explore
          </Typography>
          {NAV.map(([label, href]) => (
            <Typography
              key={href}
              component={Link}
              href={href}
              variant="body2"
              sx={linkSx}
            >
              {label}
            </Typography>
          ))}
        </Stack>

        {/* COLUMNS 2, 3 & 4: 3 Columns x 5 Service Links = 15 Links */}
        {SERVICE_COLUMNS.map((col) => (
          <Stack
            key={col.title}
            spacing={1.1}
            component="nav"
            aria-label={col.title}
          >
            <Typography
              fontWeight={700}
              color="#fff"
              sx={{ mb: 0.5, fontSize: 16 }}
            >
              {col.title}
            </Typography>
            {col.items.map(([label, href]) => (
              <Typography
                key={href + label}
                component={Link}
                href={href}
                variant="body2"
                sx={linkSx}
              >
                {label}
              </Typography>
            ))}
          </Stack>
        ))}
      </Container>

      {/* Copyright Strip */}
      <Box
        sx={{
          borderTop: "1px solid #1B5A80",
          py: 2.5,
          textAlign: "center",
          fontSize: 13,
          color: "#A2C4D3",
        }}
      >
        © {new Date().getFullYear()}{" "}
        {settings.siteName || "Alleppey Mermaid Houseboats"}. Houseboats &amp;
        Cruises in Alleppey (Alappuzha) &amp; Kumarakom, Kerala. All rights
        reserved.
      </Box>

      {/* ---------------------------------------------------- */}
      {/* MOBILE FIXED BOTTOM NAVIGATION BAR                   */}
      {/* ---------------------------------------------------- */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: "#042842",
          borderTop: "1px solid rgba(255, 255, 255, 0.15)",
          zIndex: 1200,
          boxShadow: "0 -4px 12px rgba(0,0,0,0.15)",
          justifyContent: "space-around",
          py: 1,
        }}
      >
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Box
              key={item.label}
              component={Link}
              href={item.href}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                color: isActive ? "#FDE7B0" : "#CFE3EA",
                flex: 1,
                py: 0.5,
                textAlign: "center",
                transition: "color 0.2s ease",
                "&:hover": { color: "#fff" },
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "center", mb: 0.3 }}>
                {item.icon}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  fontSize: 11,
                  fontWeight: isActive ? 700 : 500,
                  lineHeight: 1,
                }}
              >
                {item.label}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}