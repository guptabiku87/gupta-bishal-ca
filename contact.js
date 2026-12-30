// EDIT THE FIRM'S DETAILS HERE.
// Anything left as "" stays hidden on the website.
const FIRM = {
  phone: "+977 9865416888",     // e.g. "+977 51 000000"
  whatsapp: "+977 9865416888",  // include the country code, e.g. "+977 9800000000"
  email: "",     // e.g. "office@example.com"
  hours: "",     // e.g. "Sunday to Friday, 10 am to 5 pm"
  hoursNepali: "", // the same hours in Nepali, for the Nepali version
  map: "",       // Google Maps share link to the exact office
  practiceCertificate: "", // certificate of practice no. Fill in "1479" once its renewal is confirmed
};

const digits = (s) => s.replace(/\D/g, "");
const LINKS = {
  phone: (v) => "tel:" + v.replace(/[^\d+]/g, ""),
  whatsapp: (v) => "https://wa.me/" + digits(v),
  email: (v) => "mailto:" + v,
  map: (v) => v,
};

for (const [key, value] of Object.entries(FIRM)) {
  if (!value) continue;
  document.querySelectorAll(`[data-link="${key}"]`).forEach((el) => {
    el.href = LINKS[key](value);
    el.hidden = false;
  });
  document.querySelectorAll(`[data-text="${key}"]`).forEach((el) => {
    el.textContent = value;
    const row = el.closest("dl div");
    if (row) row.hidden = false;
  });
}
if (FIRM.hours && FIRM.hoursNepali) {
  document.querySelector('[data-text="hours"]').dataset.ne = FIRM.hoursNepali;
}
document.getElementById("year").textContent = new Date().getFullYear();
