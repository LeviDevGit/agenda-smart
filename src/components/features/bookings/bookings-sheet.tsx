"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SubmitEvent, useState } from "react";
import { BookingInterface } from "./useBookings";

const AVAILABLE_HOURS = ["9", "10", "11", "12", "13", "14"];

interface BookingsSheetProps {
  onCreateBooking: (booking: BookingInterface) => void;
}

function BookingsSheet({ onCreateBooking }: BookingSheetProps) {
  // ESTADO MANIPULÁVEL DO SHEET
  const [open, setOpen] = useState(false);

  // FUNÇÃO DO FORM
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const clientName = String(formData.get("clientName") ?? "").trim();
    const date = String(formData.get("date") ?? "");
    const rawHour = formData.get("hour");

    // Garante que nenhum campo obrigatório venha vazio ou nulo
    if (!clientName || !date || !rawHour) return;

    const hour = Number(rawHour);
    if (Number.isNaN(hour)) return;

    const newBooking: BookingInterface = {
      id: crypto.randomUUID(),
      clientName,
      date, // <input type="date" /> já entrega no formato "YYYY-MM-DD"
      hour,
      status: "confirmed", // ajuste para o valor inicial do seu BookingStatus
    };

    onCreateBooking(newBooking);
    e.currentTarget.reset();
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>Novo Agendamento</SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Novo Agendamento</SheetTitle>
          <SheetDescription>Agendar um novo compromisso.</SheetDescription>
        </SheetHeader>

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col justify-between"
        >
          <FieldGroup>
            {/* NOME DO CLIENTE */}
            <Field>
              <FieldLabel htmlFor="clientName">Nome do Cliente</FieldLabel>
              <Input
                id="clientName"
                name="clientName"
                placeholder="Ex: Acme Corp Strategy"
                required
              />
            </Field>

            {/* DATA */}
            <Field>
              <FieldLabel htmlFor="date">Data</FieldLabel>
              <Input id="date" name="date" type="date" required />
            </Field>

            {/* HORÁRIOS DISPONÍVEIS */}
            <FieldSet>
              <FieldLegend variant="label">Horário Disponíveis</FieldLegend>
              <RadioGroup
                name="hour"
                defaultValue={AVAILABLE_HOURS[0]}
                required
                className={"grid-cols-3"}
              >
                {AVAILABLE_HOURS.map((hour) => {
                  const itemId = `hour-${hour}`;

                  return (
                    <FieldLabel
                      key={hour}
                      htmlFor={itemId}
                      className="cursor-pointer font-normal"
                    >
                      <Field orientation="horizontal">
                        <RadioGroupItem value={hour} id={itemId} />
                        <span>{hour.padStart(2, "0")}:00</span>
                      </Field>
                    </FieldLabel>
                  );
                })}
              </RadioGroup>
            </FieldSet>
          </FieldGroup>

          <SheetFooter className="flex-row justify-end gap-4">
            <SheetClose>Cancelar</SheetClose>
            <Button type="submit">Confirmar Agendamento</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

export default BookingsSheet;
