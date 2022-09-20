import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const ArbeitsvermittlungSection = ({ content }) => {
  return (
    <Section>
      <Container>
        <h3> Arbeitsvermittlung </h3>
        <h6>Suchen Sie einen neuen Job?</h6>
        <Box>
          <p>
            Wir stellen den Kontakt zwischen Ihnen als Bewerber/in und den
            Arbeitgeber/innen her!
          </p>
        </Box>
        <h6>Das tun wir für Sie!</h6>
        <Box>
          <p>
            Es ist nicht so einfach, eine (passende) Arbeit zu finden. Daher
            wenden sich immer mehr Menschen an eine Arbeitsvermittlung.
            Hierunter werden sämtliche Tätigkeiten bezeichnet, die darauf
            ausgerichtet sind, Arbeitssuchende mit Arbeitgebern zum Zwecke des
            Abschlusses eines Arbeitsverhältnisses zusammenzuführen. Die
            Vermittlung erfolgt in der Regel durch die Agentur für Arbeit sowie
            durch private Anbieter, wie wir die BA Bildungsakademie.
          </p>
        </Box>
        <h6>Mit einen Vermittlungsgutschein bieten wir Ihnen zusätzlich:</h6>
        <Box>
          <ol className="bold">
            <li>das Erstellen eines Bewerberprofils,</li>
            <li>das Inserieren in Job- und Bewerberportalen,</li>
            <li>das Erstellen professioneller Bewerbungsunterlagen </li>
            <li>die Vorbereitung auf das Bewerbungsgespräch</li>
            <li>Beratung von Arbeitsuchenden</li>
            <li>Beratung von Ausbildungssuchenden</li>
            <li>Unterbreitung von Stellenangeboten</li>
            <li>Beratung und Unterstützung von Arbeitgebern</li>
          </ol>
        </Box>
        <h6>Wie bekomme ich einen Vermittlungsgutschein?</h6>
        <Box>
          <p>
            Der Vermittlungsgutschein heißt offiziell
            <strong>Aktivierungs- und Vermittlungsgutschein</strong>
          </p>
          <p>
            Er wird von der Agentur für Arbeit und dem Jobcenter ausgegeben und
            bescheinigt dem Arbeitsuchenden, dass bei ihm bestimmte
            Voraussetzungen zur Förderung vorliegen, so dass er in den
            Arbeitsmarkt eingegliedert werden kann. Diesen Vermittlungsgutschein
            erhält man also bei der Agentur für Arbeit bzw. beim Jobcenter und
            kann ihn dann bei einem zugelassenen Träger (private
            Arbeitsvermittler) einreichen, der nach erfolgreicher Vermittlung
            sein Honorar von der Bundesagentur für Arbeit erhält. Für den
            Arbeitsuchenden selbst fallen also keine Kosten an.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default ArbeitsvermittlungSection;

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
`;
