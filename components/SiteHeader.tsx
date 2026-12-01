"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Logo from "@/components/Logo";
import { waLink } from "@/lib/whatsapp";

export const NAV: { label: string; href: string }[] = [
  { label: "Boats", href: "/houseboats" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

interface Props {
  siteName: string;
  whatsapp: string;
}

export default function SiteHeader({ siteName, whatsapp }: Props) {
  const path = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? path === "/" : path.startsWith(href);
  const wa = waLink(whatsapp, "Hello, I would like to make an enquiry.");

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      component="header"
      sx={{
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        maxWidth: "100vw",
        overflow: "hidden",
        zIndex: 1100,
        backgroundImage: "url('/hero.webp')",
        // Desktop: top center; Mobile: left top plain sunset sky area without palm trees
        backgroundPosition: { xs: "left top", sm: "15% top", md: "top center" },
        backgroundSize: { xs: "280% auto", sm: "180% auto", md: "cover" },
        backgroundRepeat: "no-repeat",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.25)",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes headerWaPulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 168, 89, 0.7); }
          70% { box-shadow: 0 0 0 12px rgba(0, 168, 89, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 168, 89, 0); }
        }
        .header-wa-btn-animated {
          animation: headerWaPulse 2.3s infinite ease-in-out;
        }
      `,
        }}
      />

      <Toolbar
        component="nav"
        aria-label="Main"
        disableGutters
        sx={{
          maxWidth: 1200,
          width: "100%",
          minWidth: 0,
          mx: "auto",
          gap: { xs: 1, md: 3 },
          py: 1,
          px: { xs: 2, sm: 3 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          aria-label={`${siteName} home`}
          style={{
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
            textDecoration: "none",
          }}
        >
          <Logo height={70} priority />
        </Link>

        {/* Desktop Navigation Links */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 3,
            alignItems: "center",
            ml: "auto",
          }}
        >
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link key={n.href} href={n.href} style={{ textDecoration: "none" }}>
                <Button
                  sx={{
                    borderRadius: 0,
                    px: 0.5,
                    py: 1,
                    minWidth: 0,
                    fontWeight: active ? 700 : 500,
                    color: active ? "#FDE7B0" : "#FFFFFF",
                    borderBottom: active
                      ? "2.5px solid #FDE7B0"
                      : "2.5px solid transparent",
                    textTransform: "none",
                    fontSize: 15,
                    "&:hover": { bgcolor: "transparent", color: "#FDE7B0" },
                  }}
                >
                  {n.label}
                </Button>
              </Link>
            );
          })}

          {/* Book Now WhatsApp CTA */}
          <Button
            component="a"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            color="success"
            className="header-wa-btn-animated"
            startIcon={<WhatsAppIcon />}
            sx={{
              bgcolor: "#00A859",
              color: "#fff",
              textTransform: "none",
              px: 2.5,
              py: 0.9,
              borderRadius: 2.5,
              fontWeight: 600,
              fontSize: 14,
              "&:hover": { bgcolor: "#008F4C" },
            }}
          >
            Book Now
          </Button>
        </Box>

        {/* Mobile Hamburger Icon */}
        <IconButton
          edge="end"
          sx={{
            display: { xs: "inline-flex", md: "none" },
            color: "#FFFFFF",
            bgcolor: "rgba(22, 38, 35, 0.35)",
            border: "1px solid rgba(255, 255, 255, 0.4)",
            borderRadius: 2,
            p: 0.9,
            flexShrink: 0,
            "&:hover": { bgcolor: "rgba(22, 38, 35, 0.55)" },
          }}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Menu Drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 270, p: 2 }}>
          <List>
            {NAV.map((n) => {
              const active = isActive(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  style={{ textDecoration: "none" }}
                >
                  <ListItemButton
                    selected={active}
                    sx={{ borderRadius: 2, mb: 0.5 }}
                  >
                    <ListItemText
                      primary={n.label}
                      primaryTypographyProps={{
                        fontWeight: active ? 700 : 500,
                        color: active ? "#006C9C" : "text.primary",
                      }}
                    />
                  </ListItemButton>
                </Link>
              );
            })}
          </List>
          <Box sx={{ p: 1, mt: 2 }}>
            <Button
              fullWidth
              component="a"
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="success"
              className="header-wa-btn-animated"
              startIcon={<WhatsAppIcon />}
              sx={{
                bgcolor: "#00A859",
                textTransform: "none",
                py: 1.2,
                borderRadius: 2,
                fontWeight: 600,
                "&:hover": { bgcolor: "#008F4C" },
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}