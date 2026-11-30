"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  keyframes,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const throwInPop = keyframes`
  0% {
    opacity: 0.25;
    transform: scale(0.84) translateY(28px) rotate(-1.5deg);
  }
  65% {
    opacity: 1;
    transform: scale(1.03) translateY(-5px) rotate(0.4deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0) rotate(0deg);
  }
`;

export interface CategoryRowItem {
  key: string;
  title: string;
  subtitleTag: string;
  description: string;
  showFoodMenu?: boolean;
  moreHref: string;
  images: string[];
  waMessage?: string;
}

interface Props {
  rows: CategoryRowItem[];
  whatsapp: string;
}

function formatDisplayTitle(raw: string): string {
  const cleaned = raw.replace(/^\.+/, "").trim();
  if (!cleaned) return "Backwater Experience";
  return cleaned
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function CategoryRowRotator({ rows, whatsapp }: Props) {
  const [tick, setTick] = useState(0);

  // Popup states
  const [selectedRow, setSelectedRow] = useState<CategoryRowItem | null>(null);
  const [openEnquiry, setOpenEnquiry] = useState(false);
  const [openFoodModal, setOpenFoodModal] = useState(false);
  const [foodTab, setFoodTab] = useState(0);

  // Form state
  const todayStr = new Date().toISOString().split("T")[0];
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [arrivalDate, setArrivalDate] = useState(todayStr);
  const [adults, setAdults] = useState("2");
  const [childrenAbove5, setChildrenAbove5] = useState("0");
  const [childrenBelow5, setChildrenBelow5] = useState("0");
  const [rooms, setRooms] = useState("1");
  const [tripType, setTripType] = useState<
    "Day Trip ( 11AM-5PM )" | "Overnight ( 12PM-9AM )"
  >("Overnight ( 12PM-9AM )");

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenFood = (row: CategoryRowItem) => {
    setSelectedRow(row);
    setFoodTab(0);
    setOpenFoodModal(true);
  };

  const handleOpenEnquiry = (row: CategoryRowItem) => {
    setSelectedRow(row);
    setOpenEnquiry(true);
  };

  const isBoatOrPremium =
    selectedRow?.key === "houseboat" ||
    selectedRow?.key === "house-boat" ||
    selectedRow?.key === "premium";

  const handleSendWhatsApp = () => {
    let isValid = true;
    if (!name.trim()) {
      setNameError(true);
      isValid = false;
    } else {
      setNameError(false);
    }

    if (!phone.trim()) {
      setPhoneError(true);
      isValid = false;
    } else {
      setPhoneError(false);
    }

    if (!isValid) return;

    const categoryLabel = selectedRow
      ? formatDisplayTitle(selectedRow.title)
      : "Backwater Cruise";

    const message = `✨ *ALLEPPEY MERMAID HOUSEBOATS* ✨
🌊 _Experience Serene Backwaters in Luxury_ 🧜‍♀️⛵

Hi Team, I would like to inquire about booking a cruise. Here are my trip details:

━━━━━━━━━━━━━━━━━━━
👤 *GUEST INFORMATION*
- *Name:* ${name}
- *Contact Number:* ${phone}

📅 *BOOKING DETAILS*
- *Category / Package:* ${categoryLabel}
- *Arrival Date:* ${arrivalDate || "N/A"}
- *Trip Package:* ${isBoatOrPremium ? tripType : "Standard Experience"}
${isBoatOrPremium ? `• *Rooms Required:* ${rooms}` : ""}

👥 *GUEST COUNT*
- *Adults:* ${adults}
- *Children (>5 yrs):* ${childrenAbove5}
- *Children (<5 yrs):* ${childrenBelow5}
━━━━━━━━━━━━━━━━━━━

✨ *Please share the best tariff, available options, and package details for this requirement.*

Thank you! 🧜‍♀️💙`;

    const encodedMsg = encodeURIComponent(message);
    const cleanPhone = whatsapp.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setOpenEnquiry(false);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 4, md: 5 },
        }}
      >
        {rows.map((row, idx) => {
          const imgs = row.images.length > 0 ? row.images : ["/hero.webp"];
          const currentIndex = tick % imgs.length;
          const currentSrc = imgs[currentIndex];
          const isPremium = row.key === "premium";
          const displayTitle = formatDisplayTitle(row.title);
          const showFoodSection =
            Boolean(row.showFoodMenu) ||
            row.key === "premium" ||
            row.key === "houseboat";

          return (
            <Box
              key={row.key}
              sx={{
                position: "relative",
                bgcolor: "#FFFFFF",
                border: isPremium
                  ? "1.5px solid rgba(198, 151, 73, 0.65)"
                  : "1px solid rgba(22, 38, 35, 0.1)",
                borderRadius: 4,
                overflow: "hidden",
                boxShadow: isPremium
                  ? "0 16px 40px rgba(22, 38, 35, 0.1), 0 0 0 1px rgba(198, 151, 73, 0.16)"
                  : "0 10px 28px rgba(22, 38, 35, 0.06)",
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "stretch", md: "center" },
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 20px 44px rgba(22, 38, 35, 0.12)",
                },
              }}
            >
              {/* Left on Desktop / Top on Mobile: Taller image box with throw-in pop effect */}
              <Box
                sx={{
                  p: { xs: 1.5, sm: 2, md: 2.5 },
                  width: { xs: "100%", md: "44%" },
                  flexShrink: 0,
                  display: "flex",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    height: { xs: 430, sm: 480, md: 410 },
                    borderRadius: 3,
                    overflow: "hidden",
                    bgcolor: "#162623",
                  }}
                >
                  <Box
                    key={`${row.key}-${currentIndex}-${tick}`}
                    component="img"
                    src={currentSrc}
                    alt={`${displayTitle} preview ${currentIndex + 1}`}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      animation: `${throwInPop} 0.65s cubic-bezier(0.22, 1.35, 0.36, 1) both`,
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      top: 14,
                      left: 14,
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 999,
                      bgcolor: isPremium
                        ? "rgba(180, 131, 52, 0.95)"
                        : "rgba(22, 38, 35, 0.84)",
                      backdropFilter: "blur(6px)",
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1.1,
                      textTransform: "uppercase",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.6,
                      zIndex: 2,
                    }}
                  >
                    {isPremium && <AutoAwesomeIcon sx={{ fontSize: 13 }} />}
                    0{idx + 1} • {row.subtitleTag}
                  </Box>
                </Box>
              </Box>

              {/* Right on Desktop / Bottom on Mobile: Content & Actions */}
              <Box
                sx={{
                  flex: 1,
                  px: { xs: 2.5, sm: 3.5, md: 4.5 },
                  pt: { xs: 1, md: 3.5 },
                  pb: { xs: 3.25, sm: 3.75, md: 3.5 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 1.75,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: 11.5,
                      fontWeight: 800,
                      letterSpacing: 1.6,
                      textTransform: "uppercase",
                      color: "#B48334",
                      mb: 0.5,
                    }}
                  >
                    {row.subtitleTag}
                  </Typography>
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: "serif",
                      fontSize: { xs: 26, md: 33 },
                      fontWeight: 700,
                      color: "#162623",
                      lineHeight: 1.2,
                    }}
                  >
                    {displayTitle}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 52,
                    height: 2.5,
                    borderRadius: 2,
                    bgcolor: "#C69749",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: { xs: 15, md: 15.8 },
                    color: "#4A5855",
                    lineHeight: 1.7,
                  }}
                >
                  {row.description}
                </Typography>

                {showFoodSection && (
                  <Box
                    onClick={() => handleOpenFood(row)}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      color: "#009450",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                      width: "fit-content",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    <RestaurantMenuIcon sx={{ fontSize: 17 }} />
                    <span>View Food &amp; Menu Details →</span>
                  </Box>
                )}

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  sx={{ pt: 1 }}
                >
                  <Button
                    type="button"
                    variant="contained"
                    onClick={() => handleOpenEnquiry(row)}
                    startIcon={<WhatsAppIcon />}
                    sx={{
                      width: { xs: "100%", sm: "auto" },
                      background:
                        "linear-gradient(135deg, #00A859 0%, #008F4C 100%)",
                      color: "#fff",
                      textTransform: "none",
                      px: 3,
                      py: 1.25,
                      borderRadius: 2.5,
                      fontWeight: 700,
                      fontSize: 14.5,
                      boxShadow: "0 6px 18px rgba(0, 168, 89, 0.25)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #008F4C 0%, #00753E 100%)",
                      },
                    }}
                  >
                    Enquire
                  </Button>

                  <Button
                    component={Link}
                    href={"/houseboats"}
                    variant="outlined"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      width: { xs: "100%", sm: "auto" },
                      borderColor: "#162623",
                      borderWidth: "1.5px",
                      color: "#162623",
                      textTransform: "none",
                      px: 3,
                      py: 1.25,
                      borderRadius: 2.5,
                      fontWeight: 700,
                      fontSize: 14.5,
                      "&:hover": {
                        borderWidth: "1.5px",
                        borderColor: "#C69749",
                        bgcolor: "#162623",
                        color: "#FFFFFF",
                      },
                    }}
                  >
                    More
                  </Button>
                </Stack>
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Food & Beverage Menu Dialog */}
      <Dialog
        open={openFoodModal}
        onClose={() => setOpenFoodModal(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle
          sx={{
            m: 0,
            p: 3,
            fontWeight: 800,
            fontSize: 19,
            color: "#162623",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "#FAF7F2",
            borderBottom: "1px solid #EAE4D9",
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <RestaurantMenuIcon sx={{ color: "#00A859" }} />
            <span>Onboard Food &amp; Beverage Menu</span>
          </Stack>
          <IconButton onClick={() => setOpenFoodModal(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "#FAF7F2",
            px: 3,
          }}
        >
          <Tabs
            value={foodTab}
            onChange={(_, val) => setFoodTab(val)}
            indicatorColor="secondary"
            sx={{
              "& .MuiTab-root": {
                fontWeight: 700,
                textTransform: "none",
                fontSize: 15,
              },
            }}
          >
            <Tab label="Day Trip Menu" />
            <Tab label="Overnight Menu" />
          </Tabs>
        </Box>
        <DialogContent sx={{ p: 3.5 }}>
          {foodTab === 0 ? (
            <Stack spacing={2.5}>
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  🌴 Welcome Drink
                </Typography>
                <Typography variant="body2" color="text.secondary" fontSize={14}>
                  Seasonal Fruit Juice upon boarding.
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  🍛 Traditional Kerala Lunch
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 14, lineHeight: 1.7 }}
                >
                  - Kerala Matta Rice &amp; Sambar
                  <br />
                  - Karimeen Fry (Pearl Spot - Special Kerala Fish)
                  <br />
                  - Chicken Curry (Nadan style)
                  <br />
                  - Aviyal &amp; Thoran (Mixed Vegetable sides)
                  <br />- Mezhukkupuratti, Pappadam, Pickle
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  ☕ Evening Snacks
                </Typography>
                <Typography variant="body2" color="text.secondary" fontSize={14}>
                  Hot tea or coffee served with crispy Banana Fritters (Pazham
                  Pori) or local snacks.
                </Typography>
              </Box>
            </Stack>
          ) : (
            <Stack spacing={2.5}>
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  🥥 Welcome Drink
                </Typography>
                <Typography variant="body2" color="text.secondary" fontSize={14}>
                  Seasonal Fruit Juice upon boarding.
                </Typography>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mt: 1.5, mb: 1 }}
                >
                  🍛 Traditional Kerala Lunch
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 14, lineHeight: 1.7 }}
                >
                  - Kerala Matta Rice &amp; Sambar
                  <br />
                  - Karimeen Fry (Pearl Spot - Special Kerala Fish)
                  <br />
                  - Puliserry (Nadan style)
                  <br />
                  - Aviyal &amp; Thoran (Mixed Vegetable sides)
                  <br />- Mezhukkupuratti, Pappadam, Pickle
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  ☕ Evening Snacks &amp; Tea
                </Typography>
                <Typography variant="body2" color="text.secondary" fontSize={14}>
                  Evening tea/coffee with traditional snacks during sunset
                  anchorage.
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  🌙 Overnight Dinner
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 14, lineHeight: 1.7 }}
                >
                  - Soft Chappathis / Appam
                  <br />
                  - Kerala Chicken Roast / Curry/ Veg Curries
                  <br />- Fresh Salads
                </Typography>
              </Box>
              <Divider />
              <Box>
                <Typography
                  fontWeight={700}
                  color="#162623"
                  fontSize={16}
                  sx={{ mb: 1 }}
                >
                  🌅 Morning Breakfast
                </Typography>
                <Typography variant="body2" color="text.secondary" fontSize={14}>
                  Traditional Kerala Puttu &amp; Kadala Curry or Idli &amp;
                  Sambar with Coffee/Tea.
                </Typography>
              </Box>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2.5, bgcolor: "#FAF7F2" }}>
          <Button
            fullWidth
            variant="contained"
            onClick={() => {
              setOpenFoodModal(false);
              setOpenEnquiry(true);
            }}
            startIcon={<WhatsAppIcon />}
            sx={{
              background: "linear-gradient(135deg, #00A859 0%, #008F4C 100%)",
              py: 1.2,
              fontWeight: 700,
              borderRadius: 2,
            }}
          >
            Enquire With Meals Included
          </Button>
        </DialogActions>
      </Dialog>

      {/* WhatsApp Enquiry Dialog */}
      <Dialog
        open={openEnquiry}
        onClose={() => setOpenEnquiry(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { borderRadius: 4, overflow: "hidden" } }}
      >
        <Box
          sx={{
            background: "linear-gradient(135deg, #00A859 0%, #008F4C 100%)",
            color: "#fff",
            p: 3,
            position: "relative",
            textAlign: "center",
          }}
        >
          <IconButton
            aria-label="close"
            onClick={() => setOpenEnquiry(false)}
            sx={{
              position: "absolute",
              right: 12,
              top: 12,
              color: "#fff",
            }}
          >
            <CloseIcon />
          </IconButton>
          <WhatsAppIcon sx={{ fontSize: 36, mb: 1 }} />
          <Typography
            variant="h6"
            fontWeight={800}
            fontSize={19}
            sx={{ lineHeight: 1.2 }}
          >
            Book {selectedRow ? formatDisplayTitle(selectedRow.title) : "Cruise"}
          </Typography>
          <Typography
            variant="body2"
            sx={{ opacity: 0.9, fontSize: 13, mt: 0.5 }}
          >
            Fill details to instantly connect via WhatsApp
          </Typography>
        </Box>

        <DialogContent dividers sx={{ p: 3 }}>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <Box
              sx={{
                bgcolor: "#F0F8F5",
                border: "1px dashed #00A859",
                borderRadius: 2,
                p: 1.5,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <WhatsAppIcon sx={{ color: "#00A859", fontSize: 22 }} />
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  sx={{ fontWeight: 600 }}
                >
                  Direct WhatsApp Support Number:
                </Typography>
                <Typography variant="body2" fontWeight={700} color="#162623">
                  {whatsapp}
                </Typography>
              </Box>
            </Box>

            <TextField
              label="Your Name *"
              fullWidth
              size="small"
              value={name}
              error={nameError}
              helperText={nameError ? "Please enter your name to proceed" : ""}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) setNameError(false);
              }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <TextField
              label="Phone Number *"
              fullWidth
              size="small"
              type="tel"
              value={phone}
              error={phoneError}
              helperText={
                phoneError ? "Please enter your phone number to proceed" : ""
              }
              onChange={(e) => {
                setPhone(e.target.value);
                if (e.target.value.trim()) setPhoneError(false);
              }}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <TextField
              label="Arrival Date"
              type="date"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              value={arrivalDate}
              onChange={(e) => setArrivalDate(e.target.value)}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <Stack direction="row" spacing={2}>
              <TextField
                label="Adults"
                type="number"
                fullWidth
                size="small"
                inputProps={{ min: 1 }}
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                label="Kids (>5 yrs)"
                type="number"
                fullWidth
                size="small"
                inputProps={{ min: 0 }}
                value={childrenAbove5}
                onChange={(e) => setChildrenAbove5(e.target.value)}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
            </Stack>

            <Stack direction="row" spacing={2}>
              <TextField
                label="Kids (<5 yrs)"
                type="number"
                fullWidth
                size="small"
                inputProps={{ min: 0 }}
                value={childrenBelow5}
                onChange={(e) => setChildrenBelow5(e.target.value)}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />

              {isBoatOrPremium && (
                <TextField
                  label="Number of Rooms"
                  type="number"
                  fullWidth
                  size="small"
                  inputProps={{ min: 1 }}
                  value={rooms}
                  onChange={(e) => setRooms(e.target.value)}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                />
              )}
            </Stack>

            {isBoatOrPremium && (
              <FormControl component="fieldset" sx={{ mt: 1 }}>
                <FormLabel
                  component="legend"
                  sx={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: "#162623",
                    mb: 1,
                  }}
                >
                  Trip Type
                </FormLabel>
                <RadioGroup
                  value={tripType}
                  onChange={(e) =>
                    setTripType(
                      e.target.value as
                        | "Day Trip ( 11AM-5PM )"
                        | "Overnight ( 12PM-9AM )"
                    )
                  }
                >
                  <FormControlLabel
                    value="Day Trip ( 11AM-5PM )"
                    control={<Radio size="small" color="success" />}
                    label="Day Trip (11AM - 5PM)"
                  />
                  <FormControlLabel
                    value="Overnight ( 12PM-9AM )"
                    control={<Radio size="small" color="success" />}
                    label="Overnight Stay (12PM - 9AM)"
                  />
                </RadioGroup>
              </FormControl>
            )}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2.5, bgcolor: "#FAF7F2" }}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleSendWhatsApp}
            startIcon={<WhatsAppIcon />}
            sx={{
              background: "linear-gradient(135deg, #00A859 0%, #008F4C 100%)",
              py: 1.4,
              fontWeight: 800,
              textTransform: "none",
              borderRadius: 2.5,
              fontSize: 15,
              boxShadow: "0 4px 14px rgba(0, 168, 89, 0.35)",
              "&:hover": {
                background:
                  "linear-gradient(135deg, #008F4C 0%, #00753E 100%)",
                boxShadow: "0 6px 20px rgba(0, 168, 89, 0.45)",
              },
            }}
          >
            Send Enquiry
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}