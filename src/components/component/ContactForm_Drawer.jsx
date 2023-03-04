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
import { Select } from "@mantine/core";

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
          console.log("Response Succeeded");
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
        <Select
          name="kursbezeichnung"
          label="Wählen Sie einen Kurs aus"
          placeholder="Wählen Sie eines"
          data={[
            {
              value: "Deutsch im Beruf Industrie",
              label: "Deutsch im Beruf Industrie",
              group: "Sprachen",
            },
            {
              value: "Deutsch in der Pflege",
              label: "Deutsch in der Pflege",
              group: "Sprachen",
            },
            {
              value: "Deutsch im Beruf Bau",
              label: "Deutsch im Beruf Bau",
              group: "Sprachen",
            },
            {
              value: "Deutsch im Beruf Logistik",
              label: "Deutsch im Beruf Logistik",
              group: "Sprachen",
            },
            {
              value: "Jobbezogenes Deutsch",
              label: "Jobbezogenes Deutsch",
              group: "Sprachen",
            },
            {
              value: "Deutsch bei der Arbeit Gastfreundschaft",
              label: "Deutsch bei der Arbeit Gastfreundschaft",
              group: "Sprachen",
            },
            {
              value: "Professionelles Englisch – Verhandlung",
              label: "Professionelles Englisch – Verhandlung",
              group: "Sprachen",
            },
            {
              value: "Englisch für Präsentation",
              label: "Englisch für Präsentation",
              group: "Sprachen",
            },
            {
              value: "Englisch für Verkauf und Einkauf",
              label: "Englisch für Verkauf und Einkauf",
              group: "Sprachen",
            },
            {
              value: "Englisch für Meetings",
              label: "Englisch für Meetings",
              group: "Sprachen",
            },
            {
              value: "Technisches Englisch",
              label: "Technisches Englisch",
              group: "Sprachen",
            },
            {
              value: "Englisch für Logistik",
              label: "Englisch für Logistik",
              group: "Sprachen",
            },
            {
              value: "Fortbildung BKrFQG - Modul 95",
              label: "Fortbildung BKrFQG - Modul 95",
              group: "Weiterbildung",
            },
            {
              value:
                "Berufskraftfahrer-Weiterbildung - Lkw BKrFQG - Schlüsselzahl „95“",
              label:
                "Berufskraftfahrer-Weiterbildung - Lkw BKrFQG - Schlüsselzahl „95“",
              group: "Weiterbildung",
            },
            {
              value: "EU mobile Pflegekraft mit Führerschein Klasse B",
              label: "EU mobile Pflegekraft mit Führerschein Klasse B",
              group: "Weiterbildung",
            },
            {
              value: "EU Berufskraftfahrer*in im Personenverkehr",
              label: "EU Berufskraftfahrer*in im Personenverkehr",
              group: "Weiterbildung",
            },
            {
              value: "Professionelles Englisch – Verhandlung",
              label: "Professionelles Englisch – Verhandlung",
              group: "Weiterbildung",
            },
            {
              value: "Servicekraftfahrer*in (inkl. Fahrerlaubnisklasse B)",
              label: "Servicekraftfahrer*in (inkl. Fahrerlaubnisklasse B)",
              group: "Weiterbildung",
            },
            {
              value: "Boten- und Kurierfahrer (inkl. Fahrerlaubnisklasse B)",
              label: "Boten- und Kurierfahrer (inkl. Fahrerlaubnisklasse B)",
              group: "Weiterbildung",
            },
            {
              value:
                "Beschleunigte Grundqualifikation BUS (gem.BKrFQG/ BKrFQV)",
              label:
                "Beschleunigte Grundqualifikation BUS (gem.BKrFQG/ BKrFQV)",
              group: "Weiterbildung",
            },
            {
              value:
                "Beschleunigte Grundqualifikation LKW (gem.BKrFQG/ BKrFQV)",
              label:
                "Beschleunigte Grundqualifikation LKW (gem.BKrFQG/ BKrFQV)",
              group: "Weiterbildung",
            },
            {
              value:
                "Vorbereitungslehrgang für Büromanagement, Industriekaufmann",
              label:
                "Vorbereitungslehrgang für Büromanagement, Industriekaufmann",
              group: "Weiterbildung",
            },
            {
              value: "LKW-Führerschein Schnellkurs (C/CE)",
              label: "LKW-Führerschein Schnellkurs (C/CE)",
              group: "Weiterbildung",
            },
            {
              value: "Job Coaching",
              label: "Job Coaching",
              group: "Vermittlung",
            },
            {
              value: "Stabilisierung einer Beschäftigung",
              label: "Stabilisierung einer Beschäftigung",
              group: "Vermittlung",
            },
            {
              value: "Aktivierungsmaßnahme Gastronomie",
              label: "Aktivierungsmaßnahme Gastronomie",
              group: "Aktivierungscenter",
            },
            {
              value: "EU Berufskraftfahrer*in im Personenverkehr",
              label: "EU Berufskraftfahrer*in im Personenverkehr",
              group: "Aktivierungscenter",
            },
            {
              value: "Existenzgründung",
              label: "Existenzgründung",
              group: "Aktivierungscenter",
            },
            {
              value: "Bewerbungstraining",
              label: "Bewerbungstraining",
              group: "Aktivierungscenter",
            },
            {
              value: "Single Coaching",
              label: "Single Coaching",
              group: "Aktivierungscenter",
            },
            {
              value: "Motivations-Coaching",
              label: "Motivations-Coaching",
              group: "Aktivierungscenter",
            },
            {
              value: "Kaufmann/-frau für Büromanagement (IHK)",
              label: "Kaufmann/-frau für Büromanagement (IHK)",
              group: "Umschulungen",
            },
            {
              value: "Fahrlehrerausbildung",
              label: "Fahrlehrerausbildung",
              group: "Umschulungen",
            },
            {
              value: "Existenzgrundung",
              label: "Existenzgrundung",
              group: "Existenzgründung",
            },
          ]}
          data-autoFocus
          required
          withAsterisk
        />
        {/* <TextInput
          name="kursbezeichnung"
          data-autoFocus
          required
          placeholder="Kursbezeichnung"
          label="Kursbezeichnung"
          withAsterisk
        /> */}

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
