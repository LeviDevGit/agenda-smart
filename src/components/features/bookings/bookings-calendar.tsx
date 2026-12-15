"use client";

import {
  addDays,
  addWeeks,
  format,
  getDate,
  getISOWeek,
  startOfWeek,
  subWeeks,
} from "date-fns";
import { useMemo, useState } from "react";

function getWeekData(referenceDate: Date = new Date()) {
  // 1. Garante o início na segunda-feira (1)
  const weekStart = startOfWeek(referenceDate, { weekStartsOn: 1 });

  // 2. Número da semana no ano (ex: 51)
  const weekNumber = getISOWeek(weekStart);

  const monthYear = format(weekStart, "MMMM yyyy");

  // 3. Gera os 7 dias da semana com o número de cada dia
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(weekStart, index);

    return {
      date, // Necessário depois para isToday(date) e isSameDay()
      dayNumber: getDate(date), // Número do dia: 14, 15, 16...
      weekday: format(date, "EEE"), // Nome abreviado: "Mon", "Tue"...
    };
  });

  return {
    weekNumber,
    days,
    monthYear,
  };
}

function BookingsCalendar() {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  const { weekNumber, days, monthYear } = useMemo(
    () => getWeekData(currentDate),
    [currentDate],
  );

  for (let i = 0; i < 3; i++) {
    console.log(getWeekData());
  }

  return (
    <div className="h-162 border border-blue-500">
      <div className="flex justify-between">
        <div className="flex items-center gap-4">
          <h2 className="w-50 font-mono text-2xl font-semibold">{monthYear}</h2>
          <div className="flex gap-2">
            <button onClick={() => setCurrentDate((prev) => subWeeks(prev, 1))}>
              -
            </button>
            <div>{weekNumber}</div>
            <button onClick={() => setCurrentDate((prev) => addWeeks(prev, 1))}>
              +
            </button>
          </div>
        </div>
        <div className="flex gap-4">
          <div>Confirmed</div>
          <div>Pending</div>
          <div>Canceled</div>
        </div>
      </div>
      <div className="flex justify-between">
        {days.map((day) => {
          return <div key={day.date.toISOString()}>{day.dayNumber}</div>;
        })}
      </div>
    </div>
  );
}

export default BookingsCalendar;
