import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const DeutschSection = ({ content }) => {
  return (
    <Section>
      <Container>
        <h6>Deutsch im Beruf & Alltag</h6>
        <Box>
          <p>
            Die Maßnahme zielt darauf ab, berufsbezogene Kenntnisse der
            deutschen Sprache zu vermitteln, um die Möglichkeiten einer
            Arbeitsaufnahme zu verbessern bzw. die vorhandenen Sprachkompetenzen
            an die Anforderungen der jeweiligen Tätigkeit anzupassen. Die
            Zielgruppen sind demnach sowohl Arbeitssuchende als auch
            berufstätiges Personal. Für jeden Beruf sowie die Durchführung einer
            Ausbildung sind Deutschkenntnisse notwendig, die über das elementare
            A-Niveau des Gemeinsamen Europäischen Referenzrahmens hinausgehen.
            Da auch nach dem Besuch eines Integrationskurses dieses Niveau
            leider häufig noch nicht erreicht wird, ist eine Maßnahme, die
            speziell auf berufsbezogene Kenntnisse abzielt sinnvoll.{" "}
          </p>
          <p>
            Die Maßnahme wird auf die jeweiligen Teilnehmenden ausgerichtet,
            indem zunächst eine Bedarfsanalyse und Sprachniveaufeststellung
            durchgeführt wird. Dies wird in einem Erstgespräch mit den
            Teilnehmenden ermittelt. Basierend auf den derzeitigen
            Sprachkenntnissen und den sprachlichen Anforderungen in Beruf oder
            Ausbildung werden den Teilnehmenden danach die ihnen noch fehlenden
            Fertigkeiten vermittelt.
          </p>
          <p>
            Im Rahmen eines ganzheitlichen Ansatzes sollen den Teilnehmenden
            Kenntnisse in allen vier Fertigkeiten vermittelt werden, so dass
            gleichermaßen Übungen zum Lesen, Schreiben, Sprechen und Hören
            systematisch durchgeführt werden. Mithilfe authentischer Materialien
            werden so berufsbezogene Kompetenzen, wie das Nachfragen bei
            Kollegen, das Verstehen eines Arbeitsvertrages, das Verfassen des
            Lebenslaufs oder das Verständnis von Besprechungen trainiert.
          </p>
          <p>
            Nach Abschluss der Maßnahme sollen die Teilnehmenden mit ihren
            erweiterten Sprachkenntnissen die nötige sprachliche Qualifikation
            für eine Tätigkeit im jeweiligen Beruf erlangen und die sprachlichen
            Voraussetzungen für einen erfolgreichen Bewerbungsprozess haben.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default DeutschSection;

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
    width: 90%;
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
