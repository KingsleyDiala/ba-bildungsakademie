import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import {
  Textarea,
  Input,
  TextInput,
  Checkbox,
  Button,
  Group,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import InputMask from "react-input-mask";
import { useId } from "@mantine/hooks";
import "dayjs/locale/de";
import { DatePicker } from "@mantine/dates";

const ContactFormDrawer = () => {

  // Default form data
  const form = useForm({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      courseName: "",
      dateOfBirth: "",
      comment: "",
      termsOfService: false,
    },
    
    // Validate form data before sending to the server
    validate: {
      firstName: (value) =>
        typeof value !== Number && value.length < 2 ? null : "Geben Sie einen gültigen Namen an",
      firstName: (value) =>
        typeof value !== Number && value.length < 2 ? null : "Geben Sie einen gültigen Namen an",
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const id = useId();

  return (
    <Container>
      <form
        style={{ display: "flex", flexDirection: "column", rowGap: 20 }}
        onSubmit={form.onSubmit((values) => console.log(values))}
      >
        <TextInput
          data-autoFocus
          required
          placeholder="Kursbezeichnung"
          label="Kursbezeichnung"
          withAsterisk
          {...form.getInputProps("courseName")}
        />

        <TextInput
          required
          placeholder="Vorname"
          label="Vorname"
          withAsterisk
          {...form.getInputProps("firstName")}
        />

        <TextInput
          required
          {...form.getInputProps("lastName")}
          placeholder="Nachname"
          label="Nachname"
          withAsterisk
        />

        <TextInput
          required
          withAsterisk
          label="E-Mail"
          placeholder="Ihre@email.com"
          {...form.getInputProps("email")}
        />

        <Input.Wrapper id={id} label="Telefon" required>
          <Input
            required
            component={InputMask}
            mask="+49 (999) 999-99-99"
            id={id}
            placeholder="Telefon"
            {...form.getInputProps("phone")}
          />
        </Input.Wrapper>

        <DatePicker
          allowFreeInput
          withAsterisk
          locale="de"
          placeholder="Geburtsdatum"
          label="Geburtsdatum"
          {...form.getInputProps("dateOfBirth")}
        />

        <Textarea
          label="Etwas, das wir wissen sollten?"
          placeholder="Etwas, das wir wissen sollten?"
          autosize
          minRows={3}
          maxRows={4}
          {...form.getInputProps("comment")}
        />

        <Checkbox
          required
          mt="md"
          label="Hiermit akzeptiere ich die Datenschutzerklärung und erkläre mich einverstanden, dass meine in das das Kontaktformular eingegebenen Daten elektronisch gespeichert und zum Zweck der Kontaktaufnahme verarbeitet und genutzt werden!"
          {...form.getInputProps("termsOfService", { type: "checkbox" })}
        />

        <Group position="right" mt="md">
          <Button size="md" type="submit">
            Einreichen
          </Button>
        </Group>
      </form>
    </Container>
  );
};

export default ContactFormDrawer;

// =================== STYLED COMPONENTS =======================
const Container = styled.div`
  height: fit-content;
  width: 90%;
`;
