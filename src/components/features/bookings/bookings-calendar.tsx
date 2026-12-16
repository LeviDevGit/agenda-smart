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
import { Fragment, useMemo, useState } from "react";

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

const INITIAL_HORARIOS = [9, 10, 11, 12, 13];

function BookingsCalendar() {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  const { weekNumber, days, monthYear } = useMemo(
    () => getWeekData(currentDate),
    [currentDate],
  );

  const [horarios, setHorarios] = useState<number[]>(INITIAL_HORARIOS);
  //
  //   const INITIAL_HORARIOS = [9, 10, 11, 12, 13];
  //
  //   const horarios = [9, 10, 11, 12, 13];

  const canDecrease = horarios.length > INITIAL_HORARIOS.length;
  const canIncrease = horarios[horarios.length - 1] < 23;

  function handleAddHour() {
    setHorarios((prev) => {
      const lastHour = prev[prev.length - 1];
      if (lastHour >= 23) return prev;
      return [...prev, lastHour + 1];
    });
  }

  function handleRemoveHour() {
    setHorarios((prev) => {
      if (prev.length <= INITIAL_HORARIOS.length) return prev;
      return prev.slice(0, -1);
    });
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
      <div className="grid grid-cols-[72px_repeat(7,1fr)]">
        {/* CÉLULA VAZIA */}
        <div className="h-20 border border-black" />

        {/* FILEIRA DE DIAS */}
        {days.map((day) => {
          return (
            <div
              key={day.date.toISOString()}
              className="flex items-center justify-center border border-black"
            >
              {day.dayNumber}
            </div>
          );
        })}

        {/* FILEIRA DE HORARIOS */}
        {horarios.map((horario) => (
          <Fragment key={horario}>
            <div className="h-24 border border-violet-500">{horario}</div>
            {days.map((day) => (
              <div
                key={`${horario}-${day.date.toISOString()}`}
                className="flex items-center justify-center border border-green-500"
              >
                Espaço
              </div>
            ))}
          </Fragment>
        ))}
      </div>
      <div className="flex items-center justify-end gap-5">
        <button onClick={handleRemoveHour} disabled={!canDecrease}>
          -
        </button>
        <div>Horário</div>
        <button onClick={handleAddHour} disabled={!canIncrease}>
          +
        </button>
      </div>
    </div>
  );
}

export default BookingsCalendar;
