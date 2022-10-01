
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
import InputMask from "react-input-mask";
import { useId } from "@mantine/hooks";
import "dayjs/locale/de";
import { DatePicker } from "@mantine/dates";
import { useForm as mantineForm } from "@mantine/form";

// components/ContactForm.js

import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";

const ContactFormDrawer = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const [successMessage, setSuccessMessage] = useState("");

  function onSubmit(data) {
    axios
      .post("https://eo29ed7ao0k62oa.m.pipedream.net", data)
      .then((response) => {
        setSuccessMessage(
          `Vielen Dank, dass Sie uns kontaktiert haben, wir werden Ihnen in Kürze antworten.`
        );
      })
      .catch((e) => console.error(e));
  }

 // Default form data
  const form = mantineForm({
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
        typeof value !== Number && value.length < 2
          ? null
          : "Geben Sie einen gültigen Namen an",
      firstName: (value) =>
        typeof value !== Number && value.length < 2
          ? null
          : "Geben Sie einen gültigen Namen an",
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const id = useId();

  return (
    <Container>
      <form
        style={{ display: "flex", flexDirection: "column", rowGap: 20 }}
        onSubmit={handleSubmit(onsubmit)}
      >
        <TextInput
          data-autoFocus
          required
          placeholder="Kursbezeichnung"
          label="Kursbezeichnung"
          withAsterisk
          {...register("Kursbezeichnung")}
        />

        <TextInput
          required
          placeholder="Vorname"
          label="Vorname"
          withAsterisk
          {...register("Vorname")}
        />

        <TextInput
          required
          {...register("Nachname")}
          placeholder="Nachname"
          label="Nachname"
          withAsterisk
        />

        <TextInput
          required
          withAsterisk
          label="E-Mail"
          placeholder="Ihre@email.com"
          {...register("E-Mail")}
        />

        <Input.Wrapper id={id} label="Telefon" required>
          <Input
            required
            component={InputMask}
            mask="+49 (999) 999-99-99"
            id={id}
            placeholder="Telefon"
            {...register("Telefon")}
          />
        </Input.Wrapper>

        <DatePicker
          allowFreeInput
          withAsterisk
          locale="de"
          placeholder="Geburtsdatum"
          label="Geburtsdatum"
          {...register("Geburtsdatum")}
        />

        <Textarea
          label="Etwas, das wir wissen sollten?"
          placeholder="Etwas, das wir wissen sollten?"
          autosize
          minRows={3}
          maxRows={4}
          {...register("Anmerkung")}
        />

        <Checkbox
          required
          mt="md"
          label="Hiermit akzeptiere ich die Datenschutzerklärung und erkläre mich einverstanden, dass meine in das das Kontaktformular eingegebenen Daten elektronisch gespeichert und zum Zweck der Kontaktaufnahme verarbeitet und genutzt werden!"
          {...register("termsOfService", { type: "checkbox" })}
        />

        <Group position="right" mt="md">
          <Button role={"submit"} size="md" type="submit">
            {isSubmitting ? 'Verarbeiten' : 'Einreichen'}
          </Button>
          {successMessage && <p>{successMessage}</p>}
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
