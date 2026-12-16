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

function BookingSheet() {
  const AVAILABLE_HOURS = ["9", "10", "11", "12", "13", "14"];

  return (
    <Sheet>
      <SheetTrigger>Novo Agendamento</SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Novo Agendamento</SheetTitle>
          <SheetDescription>Agendar um novo compromisso.</SheetDescription>
        </SheetHeader>

        <FieldGroup>
          {/* NOME DO CLIENTE */}
          <Field>
            <FieldLabel>Nome do Cliente</FieldLabel>
            <Input />
          </Field>

          {/* DATA */}
          <Field>
            <FieldLabel>Data</FieldLabel>
            <Input type="date" />
          </Field>

          {/* HORÁRIOS DISPONÍVEIS */}
          <FieldSet>
            <FieldLegend>Horário Disponíveis</FieldLegend>
            <RadioGroup name="hour" className={"grid-cols-3"}>
              {AVAILABLE_HOURS.map((hour) => {
                return (
                  <FieldLabel key={hour}>
                    <Field orientation="horizontal">
                      <RadioGroupItem value={hour} />
                      <span>{hour}</span>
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
      </SheetContent>
    </Sheet>
  );
}

export default BookingSheet;
