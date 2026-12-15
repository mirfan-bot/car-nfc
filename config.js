/*
 * ============================================================
 *  CAR NFC PAGE – SETTINGS FILE  (this is the only file you edit)
 * ============================================================
 *  Edit the values below, save, and refresh the page.
 *  Or open admin.html, fill the form, and download a fresh copy of this file.
 *
 *  HOW MULTIPLE CARS WORK
 *    - "defaults" holds everything shared by all cars (texts, buttons, colours,
 *      and the owner's contact details).
 *    - "cars" holds one entry per car. Whatever a car sets overrides the default;
 *      anything it leaves out is taken from "defaults".
 *    - Each car is opened with its own link:   https://your-site/?car=swift
 *      Write that link to that car's NFC tag (the id after "car=" is the key
 *      used in "cars" below, e.g. swift, city).
 *    - "defaultCar" is shown when the link has no ?car=... part, so an NFC tag
 *      you already wrote with the plain URL keeps working. Remove it if you
 *      want every link to name its car.
 *    - CAR OR BIKE: every vehicle has  vehicle.type  ("car" or "bike"). The matching
 *      entry in "types" supplies that type's icon, WhatsApp message and location
 *      button text, so bikes automatically say "bike" and show a bike icon.
 *      Order of priority:  defaults  <  types[type]  <  the vehicle itself.
 *      (Set vehicle.icon on one vehicle only if you want to override the type's icon.)
 *      You can add more types (e.g. "scooter", "truck") by adding them to "types".
 *    - If a car has its own "owner" block it REPLACES the shared owner
 *      completely, so one person's number is never shown on another's car.
 *    - Any other setting (e.g. whatsappMessage, theme, extraButtons) can also be
 *      overridden inside a single car.
 *
 *  In any message you can use these placeholders:
 *     {vehicle}   -> vehicle name           (e.g. Maruti Swift)
 *     {plate}     -> registration number    (e.g. KA 00 AA 0000)
 *     {owner}     -> owner name
 *     {location}  -> Google Maps link of the finder's location (location message only)
 *  In WhatsApp messages, *text* shows as bold.
 *
 *  NOTE: this file is public (anyone can open it), so every car's phone number
 *  in it can be read by anyone who knows the site address.
 */
window.CAR_CONFIG = {
  defaultCar: "dio",                 // shown when the link has no ?car=...  ("" or remove to require it)

  // ===================================================================
  //  SHARED SETTINGS – apply to every car unless a car overrides them
  // ===================================================================
  defaults: {
    pageTitle: "Contact Vehicle Owner",

    // ---- Owner contact (used by any car that has no "owner" of its own) --
    owner: {
      name: "",                      // optional; leave "" to keep the name private
      phone: "+91 6366423864",       // number used by the Call button (with country code)
      whatsapp: "+91 7337802432"     // number used by WhatsApp + location sharing
    },

    // ---- Text on the page ----------------------------------------------
    heading: "Contact the Vehicle Owner",
    intro: "Please choose one of the options below to reach the owner.",

    // Fallback only – cars and bikes use the messages in "types" below.
    whatsappMessage:
      "Hello, I am writing about your {vehicle} with registration number *{plate}*. " +
      "Something about the vehicle needs urgent attention. Please call me back after reading this. Thank you!",

    locationMessage:
      "Hello, I am sharing the current location of your {vehicle} (*{plate}*): {location}",

    privacyNote:
      "Location privacy: your location is requested only when you tap the share button. " +
      "Your browser will ask for permission first, and nothing is shared until you allow it and continue in WhatsApp.",

    footerNote:
      "No app install needed. If you only want to notify the owner, just use Call or WhatsApp.",

    // ---- Buttons (turn any of them on/off, change text and icon) -------
    buttons: {
      call:     { enabled: true, icon: "📞", label: "Call Owner" },
      whatsapp: { enabled: true, icon: "💬", label: "WhatsApp Owner" },
      location: { enabled: true, icon: "📍", label: "Share Vehicle's Current Location" }   // fallback; see "types"
    },

    // Add as many extra buttons as you like (second contact, insurance helpline, email...).
    // url can start with https:, tel:, mailto: or sms:
    extraButtons: [
      // { icon: "📞", label: "Call Family Member", url: "tel:+910000000001" },
      // { icon: "✉️", label: "Email Owner",        url: "mailto:you@example.com" }
    ],

    // ---- Look & feel ----------------------------------------------------
    theme: {
      accent: "#2563eb",             // main button colour
      background: "#0f172a",         // page background
      card: "#1e293b",               // card background
      text: "#f1f5f9",               // text colour
      plateStyle: "white"            // "white" (private) or "yellow" (commercial)
    }
  },

  // ===================================================================
  //  VEHICLE TYPES – what changes between a car and a bike.
  //  A vehicle picks one with  vehicle: { type: "car" }  or  { type: "bike" }
  //  (a vehicle with no type is treated as "car").
  // ===================================================================
  types: {
    car: {
      vehicle: { icon: "🚗" },
      whatsappMessage:
        "Hello, I am writing about your {vehicle} with registration number *{plate}*. " +
        "Something about the car needs urgent attention. Please call me back after reading this. Thank you!",
      buttons: { location: { label: "Share Car's Current Location" } }
    },
    bike: {
      vehicle: { icon: "🏍️" },               // use 🛵 if it's a scooter
      whatsappMessage:
        "Hello, I am writing about your {vehicle} with registration number *{plate}*. " +
        "Something about the bike needs urgent attention. Please call me back after reading this. Thank you!",
      buttons: { location: { label: "Share Bike's Current Location" } }
    }
  },

  // ===================================================================
  //  YOUR VEHICLES – one entry per car or bike.  The key (swift, city, ...) is what
  //  goes in the link:  ?car=swift
  //  Use only lowercase letters, numbers, - and _ in the key.
  // ===================================================================
  cars: {

    swift: {
      vehicle: {
        type: "car",                 // "car" or "bike" – picks the icon and messages from "types"
        name: "Maruti Swift",
        plate: "KA 00 AA 0000",
        plateBadge: "IND"            // small blue strip on the plate; "" to hide it
      },
      // Extra rows shown under the plate, e.g. colour or parking spot. Leave [] for none.
      info: [
        // { label: "Colour", value: "White" },
        // { label: "Parking", value: "Block B, Slot 14" }
      ]
      // No "owner" here, so this car uses the shared owner from "defaults".
    },

    // EXAMPLE second car – replace the details or delete this block.
    city: {
      vehicle: {
        type: "car",
        icon: "🚙",                  // optional: overrides the car icon for this one vehicle
        name: "Honda City",
        plate: "KA 00 BB 1111",
        plateBadge: "IND"
      },
      info: [],
      // A different owner for this car (replaces the shared owner completely):
      owner: {
        name: "",
        phone: "+910000000001",
        whatsapp: "+910000000001"
      },
      theme: { plateStyle: "yellow" } // overrides just this one theme value for this car
    },

    // EXAMPLE bike – shows the bike icon and sends the bike message automatically.
    dio: {
      vehicle: {
        type: "bike",
        name: "DIO",
        plate: "KA 05 KA 2450",
        plateBadge: "IND"
      },
      info: []
      // No "owner" here, so this bike uses the shared owner from "defaults".
    }

  }
};
