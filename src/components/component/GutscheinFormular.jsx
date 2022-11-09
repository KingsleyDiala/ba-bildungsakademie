import { device } from "../../../public/breakpoints";
import styled from "styled-components";
import Link from "next/link";
import { Thankyou } from "../component/index";
import { useState } from "react";

const GutscheinFormular = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = {
      vorname: event.target.vorname.value,
      nachname: event.target.nachname.value,
      geburtsdatum: event.target.geburtsdatum.value,
      Kunden_BG_Nummer: event.target.Kunden_BG_Nummer.value,
      anschrift: event.target.anschrift.value,
      email: event.target.email.value,
      arbeitslos: event.target.arbeitslos.value,
      jobscuhe: event.target.jobscuhe.value,
      ALG1: event.target.ALG1.value,
      jobsuche: event.target.jobsuche.value,
      behorden: event.target.behorden.value,
      bewerbung: event.target.bewerbung.value,
      wohnungsuche: event.target.wohnungsuche.value,
      beruf_wechseln: event.target.beruf_wechseln.value,
      massnahme_teilnehmen: event.target.massnahme_teilnehmen.value,
      massnahmen_interesse: event.target.massnahmen_interesse.value,
      datenschutzerklärung: event.target.datenschutzerklärung.value,
    };

    let JSONdata = JSON.stringify(data);

    const endpoint = "/api/gutscheinFormular";
    const options = {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSONdata,
    };

    const response = await fetch(endpoint, options)
      .then((res) => {
        if (res.status === 200) {
          event.target.vorname.value = "";
          event.target.nachname.value = "";
          event.target.geburtsdatum.value = "";
          event.target.Kunden_BG_Nummer.value = "";
          event.target.anschrift.value = "";
          event.target.email.value = "";
          event.target.arbeitslos.value = "";
          event.target.jobscuhe.value = "";
          event.target.ALG1.value = "";
          event.target.jobsuche.value = "";
          event.target.behorden.value = "";
          event.target.bewerbung.value = "";
          event.target.wohnungsuche.value = "";
          event.target.beruf_wechseln.value = "";
          event.target.massnahme_teilnehmen.value = "";
          event.target.massnahmen_interesse.value = "";
          event.target.datenschutzerklärung.value = "";
          setSuccess(true);
          console.log("Response Succeeded!");
        }
      })
      .catch((err) => console.log(err));
  };
  return (
    <Section>
      <Container>
        {success ? <Thankyou /> : null}
        <TextContainer>
          <p>
            Mit diesem Formular erfahren Sie, ob Sie einen Aktivierungs- und
            Vermittlungsgutschein (AVGS) erhalten könnten. Wenn ja, leiten wir
            diese an Ihren Berater bei der Agentur für Arbeit / Jobcenter
            weiter, damit dieser Ihnen den AVGS Gutschein ausstellen kann. Das
            Ausfüllen dieses Formulars beschleunigt die Bewerbung für Sie.
          </p>
          <h6>AVGS (Aktivierungs- und Vermittlungsgutschein):</h6>
          <p>
            Mit diesem Gutschein (AVGS) wird Ihre Maßnahme bei uns bezahlt. Ihr
            Berater bei der Agentur für Arbeit oder dem Jobcenter stellt den
            AVGS aus. Gern wird er auch als Arbeitsvermittlungsgutschein
            bezeichnet.
          </p>
        </TextContainer>
        <FormContainer>
          <form onSubmit={handleSubmit}>
            <label>
              Vorname
              <input id="vorname" type={"text"} required name="vorname" />
            </label>
            <label htmlFor="nachname">
              Nachname
              <input id="nachname" type={"text"} required name="nachname" />
            </label>
            <label htmlFor="geburtsdatum">
              Geburtsdatum
              <input id="geburtsdatum" type={"date"} name="geburtsdatum" />
            </label>
            <label htmlFor="kundenNummer">
              Kunden/BG-Nummer
              <input
                id="kundenNummer"
                type={"number"}
                name="Kunden_BG_Nummer"
              />
            </label>
            <label htmlFor="anschrift">
              Anschrift
              <input id="anschrift" type={"text"} name="anschrift" />
            </label>
            <label htmlFor="email">
              E-mail-Adresse
              <input id="email" type={"email"} required name="email" />
            </label>

            <div className="optionsContainer">
              <label className="dropDown">
                Sind Sie arbeitslos?
                <select
                  placeholder="Wählen Sie eine Antwort"
                  name="arbeitslos"
                  type={"select"}
                >
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Suchen Sie Arbeit?
                <select name="jobscuhe" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Bekommen Sie ALG I / ALG II?
                <select name="ALG1" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Benötigen Sie Unterstützung bei der Jobsuche?
                <select name="jobsuche" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Benötigen Sie Unterstützung bei Behörden?
                <select name="behorden" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Benötigen Sie Hilfe bei Bewerbungen?
                <select name="bewerbung" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Suchen Sie eine Wohnung?
                <select name="wohnungsuche" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Sie möchten Ihren Beruf wechseln, wissen aber nicht, in welche
                Richtung Sie gehen sollen?
                <select name="beruf_wechseln" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>

              <label className="dropDown">
                Möchten Sie an einer Maßnahme teilnehmen, die Ihnen bei Ihren
                Bedürfnissen hilft?
                <select name="massnahme_teilnehmen" type={"select"}>
                  <option value={"Ja"}>Ja</option>
                  <option value={"Nein"}>Nein</option>
                </select>
              </label>
            </div>

            <label className="textarea">
              Welche Maßnahme interessiert Sie? Bitte schreiben Sie diese in das
              nachstehen Feld:
              <textarea name="massnahmen_interesse" />
            </label>

            <label className="checkBoxContainer">
              <div>
                <input
                  className="checkbox"
                  type={"checkbox"}
                  name="datenschutzerklärung"
                  required
                />
                <p>
                  Hiermit akzeptiere ich die
                  <Link href={"/datenschutz"}>Datenschutzerklärung</Link> und
                  erkläre mich einverstanden, dass meine in das das
                  Kontaktformular eingegebenen Daten elektronisch gespeichert
                  und zum Zweck der Kontaktaufnahme verarbeitet und genutzt
                  werden!
                </p>
              </div>
            </label>
            <input className="btn" type={"submit"} value="Abschicken" />
          </form>
        </FormContainer>
      </Container>
    </Section>
  );
};

export default GutscheinFormular;

// ============= STYLED COMPONENT ================
const Section = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 120px;
`;
const Container = styled.div`
  padding: 100px 0;
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 2rem;
  @media (max-width: 600px) {
    width: 90%;
  }
`;
const TextContainer = styled.div`
  width: 80%;
  @media ${device.laptop} {
    width: 95%;
  }
  @media ${device.mobileL} {
    width: 95%;
  }
`;
const FormContainer = styled.div`
  & form {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    position: relative;
    column-gap: 1rem;
    & form .dropDown {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      & select {
        width: 30%;
      }
    }
  }
  & form label {
    display: flex;
    flex-direction: column;
    row-gap: 10px;
    width: 48%;
    margin-top: 1rem;
  }
  & form label input {
    width: 100%;
    height: 45px;
    padding: 0px 15px;
    font-size: 0.9rem;
    border: 1px solid rgba(0, 0, 0, 0.1);
    background-color: ${({ theme }) => theme.color.lightGray};
    border-radius: 10px;
    transition: all 0.2s ease;
    &:focus {
      outline: 1px solid ${({ theme }) => theme.color.secondary2};
      box-shadow: 2px 6px 15px 4px rgba(0, 0, 0, 0.1);
    }
    & .dropDown {
      width: 20%;
    }
  }
  & form .optionsContainer {
    display: flex;
    width: 100%;
    position: relative;
    flex-wrap: wrap;
    column-gap: 2rem;
    row-gap: 2rem;
    margin-top: 1rem;
    & label {
      min-width: 200px;
    }
    & select {
      height: 40px;
      font-size: 1rem;
      border: none;
      background-color: ${({ theme }) => theme.color.lightGray};
      row-gap: 0.9rem;
      border-radius: 10px;
      padding: 10px;
      transition: all 0.2s ease;
      &:focus {
        outline: 1px solid ${({ theme }) => theme.color.secondary2};
        box-shadow: 2px 6px 15px 4px rgba(0, 0, 0, 0.1);
      }
    }
  }
  & form .textarea {
    margin-top: 2rem;
    width: 100%;
    & textarea {
      height: 100px;
      background-color: ${({ theme }) => theme.color.lightGray};
      border-radius: 10px;
      padding: 10px 20px;
      font-size: 0.9rem;
      font-family: "Poppins";
      border: 2px solid rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease;
      &:focus {
        outline: none;
        border: 2px solid ${({ theme }) => theme.color.secondary2};
        box-shadow: 2px 6px 15px 4px rgba(0, 0, 0, 0.1);
      }
    }
  }
  & form .checkBoxContainer {
    width: 100%;
    & div {
      display: flex;
      column-gap: 2rem;
      margin-top: 1rem;
    }
    & input {
      width: 30px;
      height: 30px;
      &:focus {
        outline: none;
      }
    }
    & a {
      text-decoration: underline;
      color: ${({ theme }) => theme.color.secondary2};
      &:hover {
        color: ${({ theme }) => theme.color.lightBlue};
      }
    }
  }
  & form .btn {
    padding: 15px 70px;
    cursor: pointer;
    background-color: ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.primary};
    border-radius: 25px;
    margin-top: 60px;
    font-size: 1rem;
    transition: all 0.2s ease;
    &:hover {
      background-color: ${({ theme }) => theme.color.primary};
      color: ${({ theme }) => theme.color.secondary};
      border: 2px solid ${({ theme }) => theme.color.secondary};
    }
  }

  @media ${device.laptop} {
    & form .optionsContainer {
      justify-content: space-between;
    }
    & form .optionsContainer label {
      width: 46%;
    }
  }
  @media ${device.mobileL} {
    & form .optionsContainer label {
      width: 100%;
    }
    & form label {
      width: 100%;
    }
    & form .checkBoxContainer div {
      column-gap: 1rem;
    }
  }
`;
