/* =========================================================================
   PANCH KEDAR TOUR & TRAVELS — SITE SETTINGS
   -------------------------------------------------------------------------
   Edit the values below. Anything marked  >>> FILL IN <<<  is a placeholder
   that was NOT available in the source documents.
   ========================================================================= */
window.SITE = {
  name: "Panch Kedar Tour & Travels",
  tagline: "Beyond Roads. Beyond Ordinary.",

  /* ---------- Contact ---------- */
  phone: "+91 00000 00000",          // >>> FILL IN <<< shown on the site
  whatsapp: "910000000000",          // >>> FILL IN <<< digits only, with 91 country code
  email: "info@panchkedartravels.com", // >>> FILL IN <<<
  address: [
    "Plot No. 164/1-A, First Floor, Raj Guru Marg",
    "Near Holy Convent School, Vikas Nagar",
    "New Delhi – 110059"
  ],
  facebook: "https://www.facebook.com/search/top?q=Panch%20Kedar%20Tour%20and%20Travels", // replace with page URL
  instagram: "https://www.instagram.com/panchkedartravels/",
  threads: "https://www.threads.net/@panchkedartravels",

  /* ---------- Registrations (from GST REG-06 certificate) ---------- */
  gst: {
    number: "07DZUPB3782C1Z7",
    legalName: "Kunwar Singh Bisht",
    tradeName: "Panch Kedar Tour & Travels",
    constitution: "Proprietorship",
    type: "Regular",
    validFrom: "29 April 2025",
    state: "Delhi",
    certificate: "assets/gst-certificate.pdf"
  },
  msme: {
    number: "UDYAM-DL-11-0028700",
    category: "Micro Enterprise",
    activity: "Travel agency & tour operator",
    registeredOn: "22 February 2022",
    certificate: "assets/msme-certificate.pdf"
  },

  /* ---------- Payments ---------- */
  payment: {
    upiId: "",                       // >>> FILL IN <<< e.g. "panchkedar@okicici" — a QR is generated from it
    qrImage: "",                     // optional: "assets/payment-qr.png" (your bank/PhonePe QR) — used instead of generated QR
    payeeName: "Panch Kedar Tour & Travels",
    bank: {
      accountName: "PANCH KEDAR TOUR & TRAVELS", // >>> CHECK <<<
      bankName: "Bank Name",                     // >>> FILL IN <<<
      accountNumber: "000000000000",             // >>> FILL IN <<<
      ifsc: "XXXX0000000",                       // >>> FILL IN <<<
      branch: "Branch, New Delhi",               // >>> FILL IN <<<
      accountType: "Current"                     // >>> CHECK <<<
    },
    apps: ["Google Pay", "PhonePe", "Paytm", "BHIM UPI", "NEFT / IMPS / RTGS"]
  }
};
