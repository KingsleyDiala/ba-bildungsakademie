import styled from "styled-components";
import { Thankyou } from "./index";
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
import { Autocomplete } from "@mantine/core";

// components/ContactForm.js

import React, { useState } from "react";

const ContactFormDrawer = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Get data from form
    const data = {
      kursbezeichnung: event.target.kursbezeichnung.value,
      vorname: event.target.vorname.value,
      nachname: event.target.nachname.value,
      email: event.target.email.value,
      telefon: event.target.telefon.value,
      geburtsdatum: event.target.geburtsdatum.value,
      anmerkung: event.target.anmerkung.value,
      termsOfService: event.target.termsOfService.value,
    };

    // Convert the data to JSON format.
    const JSONdata = JSON.stringify(data);

    // get endpoint
    const endpoint = "/api/form";

    // Form request for sending data to the server
    const options = {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSONdata,
    };

    // send the data to api endpoint
    const response = await fetch(endpoint, options)
      .then((res) => {
        if (res.status === 200) {
          event.target.kursbezeichnung.value = '';
          event.target.vorname.value = "";
          event.target.nachname.value = "";
          event.target.email.value = "";
          event.target.telefon.value = "";
          event.target.geburtsdatum.value = "";
          event.target.anmerkung.value = "";
          event.target.termsOfService.value = "";
          setSuccess(true);
          console.log("Response Suceeded");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const id = useId();

  return (
    <Container>
      {success ? <Thankyou /> : null}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", rowGap: 20 }}
      >
        <Autocomplete
          label="Your favorite Rick and Morty character"
          placeholder="Pick one"
          data={[
            { value: "Deutsch in der Pflege", group: "Sprachen" },
            { value: "Deutsch im Beruf Industrie", group: "Sprachen" },
            { value: "Deutsch im Beruf Bau", group: "Sprachen" },
            { value: "Deutsch im Beruf Logistik", group: "Sprachen" },
            { value: "Deutsch in der Pflege", group: "Sprachen" },
            { value: "Deutsch in der Pflege", group: "Sprachen" },
            { value: "Deutsch im Beruf Industrie", group: "Weiterbildung" },
            { value: "Deutsch im Beruf Bau", group: "Vermittlung" },
            {
              value: "Deutsch im Beruf Logistik",
              group: "Aktivierungscenter",
            },
            { value: "Summer", group: "Umschulungen" },
            { value: "Summer", group: "Existenzgründung" },
          ]}
        />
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
          name="vorname"
        />

        <TextInput
          required
          name="nachname"
          placeholder="Nachname"
          label="nachname"
          withAsterisk
        />

        <TextInput
          required
          withAsterisk
          label="email"
          placeholder="Ihre@email.com"
          name="email"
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
