import React from 'react'
import { device } from '../../../public/breakpoints'
import styled from 'styled-components'
import { Label } from '@mui/icons-material';

const GutscheinFormular = () => {
  return (
    <Section>
      <Container>
        <TextContainer>
          <p>
            Mit diesem Formular erfahren Sie, ob Sie einen Aktivierungs- und
            Vermittlungsgutschein (AVGS) erhalten könnten. Wenn ja, leiten wir
            diese an Ihren Berater bei der Agentur für Arbeit / Jobcenter
            weiter, damit dieser Ihnen die AVGS Gutschein ausstellen kann. Das
            Ausfüllen dieses Formulars beschleunigt die Bewerbung für Sie.
          </p>
          <h6>AVGS (Aktivierungs- und Vermittlungsgutschein):</h6>
          <p>
            Mit diesem Gutschein (AVGS) wird Ihre Maßnahme bei uns bezahlt. Ihr
            Berater bei der Agentur für Arbeit oder dem Jobcenter stellt die
            AVGS aus. Gern wird er auch als Arbeitsvermittlungsgutschein
            bezeichnet.
          </p>
        </TextContainer>
        <FormContainer>
          <form>
            <Label for="vorname">Vorname</Label>
            <input id="vorname" type={"text"} required name="Vorname" />
            <Label>Nachname</Label>
            <input id="nachname" type={"text"} required name="Nachname" />
            <Label for='geburtsdatum'>Geburtsdatum</Label>
            <input id="geburtsdatum" type={"date"} name="Geburtsdatum" />
            <Label for='kundenNummer'>Kunden/BG-Nummer</Label>
            <input id='kundenNummer' type={"number"} name="Kunden/BG-Nummer" />
            <Label>
              Anschrift
              <input type={"text"} name="Anschrift" />
            </Label>
            <Label>
              E-mail-Adresse
              <input type={"email"} required name="E-Mail-Adresse" />
            </Label>
            <div>
              <Label>
                {" "}
                Sind Sie arbeitslos?
                <input type={"radio"} name="ja" />
              </Label>
            </div>
          </form>
        </FormContainer>
      </Container>
    </Section>
  );
}

export default GutscheinFormular;




// ============= STYLED COMPONENT ================
const Section = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 130px;
`;
const Container = styled.div`
  padding: 100px 0;
  width: 80%;
  max-width: 1232px;
  height: fit-content;

`;
const TextContainer = styled.div``;
const FormContainer = styled.div``;