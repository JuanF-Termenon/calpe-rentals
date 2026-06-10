export type Plan = "trial" | "starter" | "pro" | "enterprise";
export type BookingStatus = "pending" | "confirmed" | "checked_in" | "checked_out" | "canceled";
export type BookingSource = "direct" | "airbnb" | "booking" | "vrbo" | "other";
export type CleaningStatus = "pending" | "in_progress" | "completed" | "canceled";
export type MessageStatus = "pending" | "sent" | "delivered" | "failed";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  locale: string;
  created_at: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  plan: Plan;
  plan_status: string;
  created_at: string;
}

export interface Property {
  id: string;
  organization_id: string;
  name: string;
  address: string | null;
  city: string;
  bedrooms: number;
  max_guests: number;
  nightly_rate: number | null;
  check_in_time: string;
  check_out_time: string;
  wifi_password: string | null;
  access_code: string | null;
  notes: string | null;
  status: "active" | "inactive" | "maintenance";
  created_at: string;
}

export interface Booking {
  id: string;
  property_id: string;
  guest_name: string;
  guest_email: string | null;
  guest_phone: string | null;
  guest_locale: string;
  check_in: string;
  check_out: string;
  guests: number;
  total_price: number | null;
  source: BookingSource;
  external_id: string | null;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
  property?: Property;
}

export interface CleaningTask {
  id: string;
  property_id: string;
  booking_id: string | null;
  assigned_to: string | null;
  scheduled_at: string;
  status: CleaningStatus;
  notes: string | null;
  created_at: string;
  property?: Property;
}

export interface Message {
  id: string;
  organization_id: string;
  booking_id: string | null;
  recipient_phone: string;
  template_key: string | null;
  body: string;
  channel: "whatsapp" | "sms" | "email";
  status: MessageStatus;
  external_id: string | null;
  sent_at: string | null;
  created_at: string;
}

export interface MessageTemplate {
  id: string;
  organization_id: string;
  key: string;
  name: string;
  body_es: string;
  body_en: string | null;
  body_de: string | null;
  active: boolean;
}

export const DEFAULT_TEMPLATES: Omit<MessageTemplate, "id" | "organization_id">[] = [
  {
    key: "booking_confirmed",
    name: "Reserva confirmada",
    body_es: "¡Hola {{guest_name}}! Tu reserva en {{property_name}} está confirmada. Check-in: {{check_in}} a las {{check_in_time}}. Código de acceso: {{access_code}}. ¡Bienvenido a Calpe!",
    body_en: "Hi {{guest_name}}! Your booking at {{property_name}} is confirmed. Check-in: {{check_in}} at {{check_in_time}}. Access code: {{access_code}}. Welcome to Calpe!",
    body_de: "Hallo {{guest_name}}! Ihre Buchung in {{property_name}} ist bestätigt. Check-in: {{check_in}} um {{check_in_time}}. Zugangscode: {{access_code}}. Willkommen in Calpe!",
    active: true,
  },
  {
    key: "check_in_reminder",
    name: "Recordatorio check-in",
    body_es: "Hola {{guest_name}}, mañana es tu llegada a {{property_name}}. Check-in a partir de las {{check_in_time}}. WiFi: {{wifi_password}}. ¿Alguna duda? Responde aquí.",
    body_en: "Hi {{guest_name}}, tomorrow you arrive at {{property_name}}. Check-in from {{check_in_time}}. WiFi: {{wifi_password}}. Any questions? Reply here.",
    body_de: "Hallo {{guest_name}}, morgen ist Ihre Ankunft in {{property_name}}. Check-in ab {{check_in_time}}. WLAN: {{wifi_password}}. Fragen? Antworten Sie hier.",
    active: true,
  },
  {
    key: "check_out_reminder",
    name: "Recordatorio check-out",
    body_es: "Hola {{guest_name}}, hoy es tu check-out a las {{check_out_time}}. Por favor deja las llaves en el buzón. ¡Gracias por tu visita!",
    body_en: "Hi {{guest_name}}, today is check-out at {{check_out_time}}. Please leave keys in the mailbox. Thanks for your stay!",
    body_de: "Hallo {{guest_name}}, heute ist Check-out um {{check_out_time}}. Bitte lassen Sie die Schlüssel im Briefkasten. Danke für Ihren Aufenthalt!",
    active: true,
  },
];

export const PLANS = {
  trial: { name: "Prueba", price: 0, properties: 2, label: "14 días gratis" },
  starter: { name: "Starter", price: 29, properties: 5, label: "29 €/mes" },
  pro: { name: "Pro", price: 59, properties: 20, label: "59 €/mes" },
  enterprise: { name: "Enterprise", price: 149, properties: 999, label: "149 €/mes" },
} as const;
