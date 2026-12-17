import { useState } from "react";

type BookingStatus = "confirmed" | "pending" | "canceled";

export interface BookingInterface {
  id: string;
  clientName: string;
  date: string; // Formato "YYYY-MM-DD" (ex: "2026-12-16")
  hour: number; // ex: 9, 10, 11...
  status: BookingStatus;
}

const INITIAL_BOOKINGS: BookingInterface[] = [
  {
    id: "1",
    clientName: "Acme Corp Strategy",
    date: "2026-12-16",
    hour: 9,
    status: "confirmed",
  },
  {
    id: "2",
    clientName: "Microsoft",
    date: "2026-12-16",
    hour: 12,
    status: "confirmed",
  },
  {
    id: "3",
    clientName: "Nvidia",
    date: "2026-12-16",
    hour: 15,
    status: "confirmed",
  },
];

export function useBookings() {
  const [bookings, setBookings] =
    useState<BookingInterface[]>(INITIAL_BOOKINGS);

  return { bookings, setBookings };
}
