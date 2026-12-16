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
  phone: "+91 85959 25895",          // shown on the site (call link)
  morePhones: ["+91 85958 92300", "+91 99581 05519"], // extra call numbers (from the itinerary PDFs)
  whatsapp: "918595925895",          // digits only, with 91 country code
  email: "panchkedartravel@gmail.com", // as printed on the itinerary PDFs
  address: [
    "41, Site 1, Vikaspuri",
    "New Delhi – 110018"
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
    upiId: "",                       // UPI QR coming soon: add the UPI ID here and a QR is generated automatically
    qrImage: "",                     // or put your bank's QR at "assets/payment-qr.png" and set this path
    payeeName: "Panch Kedar Tour And Travels",
    bank: {
      accountName: "Panch Kedar Tour And Travels",
      bankName: "HDFC Bank",
      accountNumber: "50200105225555",
      ifsc: "HDFC0007032",
      branch: "Vikaspuri, New Delhi"
    },
    apps: ["NEFT", "IMPS", "RTGS", "Bank deposit"]
  }
};
