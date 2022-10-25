import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const Impressum = ({ content }) => {
  return (
    <Section>
      <Container>
        <h5>Angaben gemäß § 5 TMG</h5>
        <h6>BA Bildungsakademie GmbH</h6>
        <Box>
          <p>Lappenhügel 10 99098 Erfurt</p>
          <p>Schulungsort: Stotternheimerstrasse 6 / 7 - 99086 Erfurt</p>
          <p>Handelsregister: HRB 514354</p>
          <p>
            Nach Abschluss der Maßnahme sollen die Teilnehmenden mit ihren
            erweiterten Sprachkenntnissen die nötige sprachliche Qualifikation
            für eine Tätigkeit im jeweiligen Beruf erlangen und die sprachlichen
            Voraussetzungen für einen erfolgreichen Bewerbungsprozess haben.
          </p>
          <p>Registergericht: Amtsgericht Jena</p>
          <p>
            <strong>Vertreten durch:</strong>
          </p>
          <p>Benjamin Anthony</p>
          <p>Lappenhügel 10</p>
          <p>99098 Erfurt</p>
        </Box>
        <h6>Kontakt</h6>
        <Box>
          <p>Telefon: +49 (0) 361 / 789 88101</p>
          <p>Telefax: +49 (0) 361 / 789 88102</p>
          <p>E-Mail: service@ba-bildungsakademie.de</p>
        </Box>
        <h6>Umsatzsteuer-ID</h6>
        <Box>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:
          </p>
          <p>USt. ID: DE815748199</p>
        </Box>
        <h6>Aufsichtsbehörde</h6>
        <Box>
          <p>
            <strong>
              GUT Certifizierungsgesellschaft für Managementsysteme mbH
            </strong>
          </p>
          <p>Eichenstraße 3b</p>
          <p>12435 Berlin</p>
          <p>Tel: +49 30 2332021 - 0</p>
          <p>Fax: +49 30 2332021 - 39</p>
          <p>E-Mail: info@gut-cert.de</p>
          <p>Web: https://www.gut-cert.de/</p>
        </Box>
        <h6>Website Programmierung und Umsetzung</h6>
        <Box>
          <p>BA Design</p>
          <p>Kingsley Diala</p>
          <p>Goethestr. 23a</p>
          <p>99310 Arnstadt</p>
          <p>Telefon: 017641775052</p>
          <p>Email: dialakingsley2@gmail.com</p>
        </Box>
        <h6>Streitschlichtung</h6>
        <Box>
          <p>
            Die Europäische Kommission stellt eine Plattform zur
            Online-Streitbeilegung (OS) bereit:
            https://ec.europa.eu/consumers/odr.
          </p>
          <p>Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>
          <p>
            Wir sind nicht bereit oder verpflichtet, an
            Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
            teilzunehmen.
          </p>
          <p>
            Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine
            Haftung für die Inhalte externer Links. Für den Inhalt der
            verlinkten Seiten sind ausschließlich deren Betreiber
            verantwortlich.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default Impressum;

// ============== STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.mobileL} {
    top: 90px;
  }
`;
const Container = styled.div`
  width: 65%;
  max-width: 1232px;
  height: fit-content;
  padding: 100px 0px;
  & h6 {
    margin: 2.5rem 0 1rem 0;
    opacity: 0.9;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & h5 {
    margin: 2rem 0 1rem 0;
    opacity: 0.9;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & h3 {
    margin: 0 0 2rem 0;
    opacity: 0.9;
    font-size: 30px;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 10px 20px;
    border-radius: 10px;
  }
  & .bold {
    font-weight: 400;
    font-style: italic;
  }
  & p {
    opacity: 0.8;
  }
  @media ${device.laptop} {
    width: 80%;
    padding-top: 50px;
  }
  @media ${device.mobileL} {
    width: 93%;
  }
`;
const Box = styled.div`
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 20px 20px;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  row-gap: 0.5rem;
`;
