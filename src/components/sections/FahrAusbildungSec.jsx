import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const FahrlehrerAusbildungSection = ({ content }) => {
  return (
    <Section>
      <Container>
        <h3> Fahrlehrer werden </h3>
        <h6>Unzufrieden mit der Jobsituation?</h6>
        <Box>
          <p>
            Sind Sie gelangweilt von Ihrem monotonen Arbeitsalltag? Genervt
            davon, dass Ihre Arbeit nicht gewürdigt wird? Und Sie suchen nach
            einem Job, indem Sie Spaß haben und wo Sie was bewegen können? Wir
            von der BA Bildungsakademie haben eine Lösung für Sie.{" "}
          </p>
          <p>
            Mit uns können Sie jetzt Ihre Ausbildung zum Fahrlehrer / zur
            Fahrlehrerin absolvieren. Wenn Sie Fahrlehrer werden erreichen Sie
            den Einstieg in einen der schönsten Berufe der Welt. Profitieren Sie
            auch von uns und beginne noch heute Ihre Ausbildung in der
            Fahrschule Erfurt.
          </p>
        </Box>
        <h6>Warum Sie eine Fahrlehrerausbildung machen sollten!</h6>
        <Box>
          <p>
            Wer gerne im Auto unterwegs ist und Freude daran hat, anderen
            Menschen etwas beizubringen, könnte über den Beruf als Fahrlehrer
            nachdenken. Natürlich gibt es für diesen Beruf ein paar
            Voraussetzungen, die man mitbringen sollte.
          </p>
          <ul className="bold">
            <li>Mindestalter beträgt 21 Jahre</li>
            <li>
              Abgeschlossene Berufsausbildung oder Abitur sowie seit mindestens
              drei Jahren eine Fahrerlaubnis Klasse B{" "}
            </li>
          </ul>
        </Box>
        <h6>Auch für Quereinsteiger geeignet!</h6>
        <Box>
          <p>
            Fahrlehrer werden fast überall gesucht. Es besteht ein deutlicher
            Mangel an qualifizierten Kräften. In ganz Deutschland herrscht ein
            großer Fahrlehrermangel. Und auch in naher Zukunft sieht es nicht
            besser aus. Viele Fahrlehrer werden in die Rente gehen und es sind
            kaum neu ausgebildeten Fahrlehrer am Start. Deswegen lohnt sich die
            Umschulung zum Fahrlehrer oder die Ausbildung zum Fahrlehrer bzw.
            zur Fahrlehrerin allemal.
          </p>
          <p>
            Der Fahrlehrerberuf ist kein Ausbildungsberuf im üblichen Sinne.
            Deshalb sind die meisten Fahrlehrer Quereinsteiger. Es gibt weder
            eine Altersbeschränkung nach oben, noch ist es wichtig, welcher
            Beruf vorher ausgeübt wurde. Für den Fahrlehrer-Beruf ist es aber
            unabkömmlich, dass man gerne mit Menschen zu tun hat. Er ist eher
            pädagogischer denn technischer Natur.
          </p>
        </Box>
        <h6>Viele Erfolgserlebnisse</h6>
        <Box>
          <p>
            Die Vorteile sind klar die flexiblen Arbeitszeiten, dazu beschert
            der Job einem viele Erfolgserlebnisse und dankbare Kunden. Außerdem
            ist das Tätigkeitsfeld sehr vielseitig und erweiterbar durch
            Zusatzqualifikationen, die man erlangen kann.{" "}
          </p>
        </Box>
        <Box>
          <p>
            Die BA Bildungsakademie GmbH ist eine staatlich anerkannte
            Bildungsakademie mit einer Fahrschulabteilung. Als führende Akademie
            in Thüringen sind wir bestens gerüstet und aufgestellt, um
            Wiedereinsteiger in den Arbeitsmarkt auszubilden. Wir bilden
            Fahrlehrer aller Klassen aus. Wir verfügen über ein qualifiziertes
            Team aus Fahrlehrern, Pädagogen, Technikern und Rechtsanwälten. Wir
            setzen auf modernste Technik und eine langfristige Betreuung, um
            insbesondere jungen Menschen den Einstieg als Fahrlehrer so einfach
            wie möglich zu machen.
          </p>
          <p>
            Mit einem guten Verständnis des Fahrschulsektors und der Abwertung
            von Fahrlehrern haben wir als Institution das beste Team entwickelt,
            um dieses Problem zu lösen. Fahrlehrer sind heute sehr gefragt und
            werden angesichts des Wachstums unseres Verkehrssystems auch
            weiterhin gebraucht werden. Diese Ausbildung schließt die Lücke im
            Fahrschulbereich.
          </p>
          <p>
            Da einige Fahrlehrer im Laufe der Jahre in den wohlverdienten
            Ruhestand gehen werden, wird der Bedarf an Fahrlehrern auch in den
            nächsten Jahren anhalten. Was wiederum zu einem sicheren
            Arbeitsplatz nach der Ausbildung zum Fahrlehrer führt. Melden Sie
            sich noch heute bei uns und sichern Sie sich Ihren Ausbildungsplatz.
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default FahrlehrerAusbildungSection;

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
