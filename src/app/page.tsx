"use client";

import BookingsCalendar from "@/components/features/bookings/bookings-calendar";
import BookingsSheet from "@/components/features/bookings/bookings-sheet";
import {
  BookingInterface,
  useBookings,
} from "@/components/features/bookings/useBookings";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const { bookings, setBookings } = useBookings();

  function handleCreateBooking(newBooking: BookingInterface) {
    setBookings((prev) => [...prev, newBooking]);
  }

  return (
    <div className="flex min-h-screen w-screen">
      <Sidebar />
      <div className="w-full">
        <header className="border-outline-variant px-gutter sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-sidebar px-4">
          <div>Search</div>
          <div className="flex gap-4">
            <button>Notificacoes</button>
            <button>Duvidas</button>
            <button>Perfil</button>
          </div>
        </header>
        <main className="box-border flex w-full flex-col gap-8 border border-red-500 p-4">
          <div className="flex flex-col justify-between">
            <div className="flex justify-between">
              <div>
                <h1>Overview</h1>
                <p>Manage your weekly schedule and track performance.</p>
              </div>
              <BookingsSheet onCreateBooking={handleCreateBooking} />
            </div>
            <div className="flex h-25 justify-between gap-8 border border-green-500">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Total Bookings</CardTitle>
                </CardHeader>
                <CardContent></CardContent>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Revenue</CardTitle>
                </CardHeader>
                <CardContent></CardContent>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Pending Approvals</CardTitle>
                </CardHeader>
                <CardContent></CardContent>
              </Card>
            </div>
          </div>
          <BookingsCalendar bookings={bookings} />
        </main>
      </div>
    </div>
  );
}
