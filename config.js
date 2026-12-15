/*
 * ============================================================
 *  CAR NFC PAGE – SETTINGS FILE  (this is the only file you edit)
 * ============================================================
 *  Edit the values below, save, and refresh the page.
 *  Or open admin.html, fill the form, and download a fresh copy of this file.
 *
 *  In any message you can use these placeholders:
 *     {vehicle}   -> vehicle name           (e.g. Maruti Swift)
 *     {plate}     -> registration number    (e.g. KA 00 AA 0000)
 *     {owner}     -> owner name
 *     {location}  -> Google Maps link of the finder's location (location message only)
 *  In WhatsApp messages, *text* shows as bold.
 */
window.CAR_CONFIG = {
  pageTitle: "Contact Vehicle Owner",

  // ---- Vehicle card -------------------------------------------------
  vehicle: {
    icon: "🚗",                    // any emoji
    name: "Maruti Swift",
    plate: "KA 00 AA 0000",
    plateBadge: "IND"              // small blue strip on the plate; "" to hide it
  },

  // Extra rows shown under the plate, e.g. colour or parking spot. Leave [] for none.
  info: [
    // { label: "Colour", value: "White" },
    // { label: "Parking", value: "Block B, Slot 14" }
  ],

  // ---- Owner contact ------------------------------------------------
  owner: {
    name: "",                      // optional; leave "" to keep the name private
    phone: "+910000000000",        // number used by the Call button (with country code)
    whatsapp: "+910000000000"      // number used by WhatsApp + location sharing
  },

  // ---- Text on the page --------------------------------------------
  heading: "Contact the Vehicle Owner",
  intro: "Please choose one of the options below to reach the owner.",

  whatsappMessage:
    "Hello, I am writing about your {vehicle} with registration number *{plate}*. " +
    "Something about the car needs urgent attention. Please call me back after reading this. Thank you!",

  locationMessage:
    "Hello, I am sharing the current location of your {vehicle} (*{plate}*): {location}",

  privacyNote:
    "Location privacy: your location is requested only when you tap the share button. " +
    "Your browser will ask for permission first, and nothing is shared until you allow it and continue in WhatsApp.",

  footerNote:
    "No app install needed. If you only want to notify the owner, just use Call or WhatsApp.",

  // ---- Buttons (turn any of them on/off, change text and icon) -----
  buttons: {
    call:     { enabled: true, icon: "📞", label: "Call Owner" },
    whatsapp: { enabled: true, icon: "💬", label: "WhatsApp Owner" },
    location: { enabled: true, icon: "📍", label: "Share Car's Current Location" }
  },

  // Add as many extra buttons as you like (second contact, insurance helpline, email...).
  // url can start with https:, tel:, mailto: or sms:
  extraButtons: [
    // { icon: "📞", label: "Call Family Member", url: "tel:+910000000001" },
    // { icon: "✉️", label: "Email Owner",        url: "mailto:you@example.com" }
  ],

  // ---- Look & feel --------------------------------------------------
  theme: {
    accent: "#2563eb",             // main button colour
    background: "#0f172a",         // page background
    card: "#1e293b",               // card background
    text: "#f1f5f9",               // text colour
    plateStyle: "white"            // "white" (private) or "yellow" (commercial)
  }
};
