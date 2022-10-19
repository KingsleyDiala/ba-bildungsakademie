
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
import { RepeatOneSharp } from "@mui/icons-material";

const ContactFormDrawer = () => {
  
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Get data from form
    const data = {
      kursbezeichnung: event.target.kursbezeichnung.value,
      vorname: event.targe.vorname.value,
      nachname: event.target.nachname.value,
      email: event.target.email.value,
      telefon: event.target.telefone.value,
      geburtsdatum: event.target.geburtsdatum.value,
      anmerkung: event.target.anmerkung.value,
      termsOfService: event.target.termsOfService.value,
    };

    // Convert the data to JSON format.
    const JSONdata = JSON.stringify(data);

    // get endpoint
    const endpoint = '/api/form'

    // Form request for sending data to the server
    const options = {
      method: 'POST',
      header: {
        'Content-Type': 'application/json'
      },
      body: JSONdata,
    }

    // send the data to api endpoint
    const response = await fetch(endpoint, options)

    // get data from server
    const result = await response.json();
    alert(result);

  }
  const id = useId();

  return (
    <Container>
      <form style={{ display: "flex", flexDirection: "column", rowGap: 20 }}>
        <TextInput
          name="kursbezeichnung"
          data-autoFocus
          required
          placeholder="Kursbezeichnung"
          label="Kursbezeichnung"
          withAsterisk
        />

        <TextInput
          required
          placeholder="Vorname"
          label="Vorname"
          withAsterisk
          name="Vorname"
        />

        <TextInput
          required
          name="Nachname"
          placeholder="Nachname"
          label="nachname"
          withAsterisk
        />

        <TextInput
          required
          withAsterisk
          label="email"
          placeholder="Ihre@email.com"
          name="E-Mail"
        />

        <Input.Wrapper id={id} label="Telefon" required>
          <Input
            required
            component={InputMask}
            mask="+49 (999) 999-99-99"
            id={id}
            placeholder="Telefon"
            name="telefon"
          />
        </Input.Wrapper>

        <DatePicker
          allowFreeInput
          withAsterisk
          locale="de"
          placeholder="Geburtsdatum"
          label="Geburtsdatum"
          name="geburtsdatum"
        />

        <Textarea
          label="Etwas, das wir wissen sollten?"
          placeholder="Etwas, das wir wissen sollten?"
          autosize
          minRows={3}
          maxRows={4}
          name="anmerkung"
        />

        <Checkbox
          required
          mt="md"
          label="Hiermit akzeptiere ich die Datenschutzerklärung und erkläre mich einverstanden, dass meine in das das Kontaktformular eingegebenen Daten elektronisch gespeichert und zum Zweck der Kontaktaufnahme verarbeitet und genutzt werden!"
          name="termsOfService"
        />

        <Group position="right" mt="md">
          <Button role={"submit"} size="md" type="submit">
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
