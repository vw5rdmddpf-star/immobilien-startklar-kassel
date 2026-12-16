// Terminanfragen im Demo-Modus laufen über /api/leads (Feld "appointment").
// Diese Route existiert, damit externe Formulare (z. B. Landingpages) eine eindeutige URL haben.
export { POST } from "@/app/api/leads/route";
