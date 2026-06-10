import type { Booking, Property } from "@/types/database";

export const DEMO_PROPERTIES: Property[] = [
  {
    id: "demo-1",
    organization_id: "demo-org",
    name: "Apartamento Peñón",
    address: "Av. de Ifach 12, 3ºA",
    city: "Calpe",
    bedrooms: 2,
    max_guests: 4,
    nightly_rate: 95,
    check_in_time: "15:00",
    check_out_time: "11:00",
    wifi_password: "Calpe2024!",
    access_code: "4821",
    notes: "Vistas al Peñón de Ifach",
    status: "active",
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-2",
    organization_id: "demo-org",
    name: "Villa Arenal",
    address: "C/ Lepanto 8",
    city: "Calpe",
    bedrooms: 3,
    max_guests: 6,
    nightly_rate: 140,
    check_in_time: "16:00",
    check_out_time: "10:00",
    wifi_password: "ArenalWifi",
    access_code: "7392",
    notes: null,
    status: "active",
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-3",
    organization_id: "demo-org",
    name: "Estudio Puerto",
    address: "Paseo Marítimo 45",
    city: "Calpe",
    bedrooms: 1,
    max_guests: 2,
    nightly_rate: 65,
    check_in_time: "15:00",
    check_out_time: "11:00",
    wifi_password: "Puerto123",
    access_code: "1156",
    notes: "Ideal parejas",
    status: "active",
    created_at: new Date().toISOString(),
  },
];

const today = new Date();
const addDays = (d: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() + d);
  return date.toISOString().split("T")[0];
};

export const DEMO_BOOKINGS: Booking[] = [
  {
    id: "demo-b1",
    property_id: "demo-1",
    guest_name: "Hans Müller",
    guest_email: "hans@example.de",
    guest_phone: "+49 170 1234567",
    guest_locale: "de",
    check_in: addDays(2),
    check_out: addDays(9),
    guests: 3,
    total_price: 665,
    source: "airbnb",
    external_id: "HM-28491",
    status: "confirmed",
    notes: null,
    created_at: new Date().toISOString(),
    property: DEMO_PROPERTIES[0],
  },
  {
    id: "demo-b2",
    property_id: "demo-2",
    guest_name: "Sarah Johnson",
    guest_email: "sarah@example.co.uk",
    guest_phone: "+44 7700 900123",
    guest_locale: "en",
    check_in: addDays(0),
    check_out: addDays(7),
    guests: 4,
    total_price: 980,
    source: "booking",
    external_id: null,
    status: "checked_in",
    notes: "Llegada tarde, 22:00",
    created_at: new Date().toISOString(),
    property: DEMO_PROPERTIES[1],
  },
  {
    id: "demo-b3",
    property_id: "demo-3",
    guest_name: "María García",
    guest_email: "maria@gmail.com",
    guest_phone: "+34 612 345 678",
    guest_locale: "es",
    check_in: addDays(14),
    check_out: addDays(17),
    guests: 2,
    total_price: 195,
    source: "direct",
    external_id: null,
    status: "confirmed",
    notes: null,
    created_at: new Date().toISOString(),
    property: DEMO_PROPERTIES[2],
  },
];

export function isDemoMode() {
  return (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL === "your_supabase_url"
  );
}
