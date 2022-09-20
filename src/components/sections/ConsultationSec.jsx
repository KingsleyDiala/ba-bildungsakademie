import React from "react";
import { device } from "../../../public/breakpoints";
import styled from "styled-components";

const ConsultationSection = ({ content }) => {
  console.log(content.content);
  const data = content.content.html;
  try {
    const text = JSON.parse(data);
    console.log(text);
  } catch (err) {
    console.error(err);
  }

  return (
    <Section>
      <Container>
        <h3> GrundungsBeratung </h3>
        <h6> Existenzgründung </h6>
        <Box>
          <p>
            Wissen Sie, dass Sie die Beratung zu 100 % finanzieren können?
            Buchen Sie ein kostenloses Erstgespräch für weitere Informationen.
          </p>
          <p>
            Ein neues Unternehmen zu gründen ist eine entmutigende Aufgabe,
            jedoch nicht so stressig, wenn Sie Zugang zu finanzielle
            Fördermittel haben.
          </p>
        </Box>
        <h6>Richtiges Starten</h6>
        <Box>
          <p>
            Die BA Bildungsakademie Erfurt unterstützt Existenzgründer von Ihrer
            Idee über die Firmengründung, bis hin zur Markteinführung und
            erfolgreichen Etablierung am Markt. Wir hören Ihnen wirklich zu,
            erstellen ein individuelles Konzept für Sie und begleiten Sie –
            natürlich immer nach bewährten Methoden.
          </p>
          <p>
            Die BA Bildungsakademie führt Sie durch die folgenden einfachen
            Schritte, um ein komplexes Ergebnis für Ihre neuen Geschäftsideen zu
            erstellen. Wir nehmen Ihre Ideen persönlich und verhelfen Ihnen zu
            einem erfolgreichen Start.
          </p>
        </Box>
        <h6>Kennenlernen der verschiedenen Geschäftsformen </h6>
        <Box>
          <ol className="bold">
            <li>
              Vor und Nachteile der verschiedenen Geschäftsformen und Branchen
            </li>
            <li>
              die Besonderheiten eines Unternehmens und
              Finanzierungsmöglichkeiten
            </li>
            <li> Vorteile eines kleinen Unternehmens</li>
            <li>
              bekannte Schwierigkeiten bei der Führung Ihres eigenen
              Unternehmens
            </li>
            <li>Wählen Sie die richtige Geschäftsform für Ihre Ideen</li>
            <li>den perfekten Businessplan für Ihre Geschäftsidee erstellen</li>
          </ol>
        </Box>
        <h6>Buchhaltung</h6>
        <Box>
          <p>
            Nachdem Ihr Businessplan erstellt wurde, zeigen wir Ihnen, wie die
            Buchhaltung funktioniert und wie Sie buchhalterische Fähigkeiten am
            besten in Ihrem Unternehmen umsetzen können. Am Ende wird ein
            Finanzplan erstellt. Der Finanzplan ist notwendig, damit Sie den
            finanziellen Weg und die Zukunft Ihres Unternehmens kennen. Für
            Investoren ist es auch wichtig zu sehen, wie profitabel Ihr
            Unternehmen ist. Sie könnten gutes Kapital generieren, wenn Ihr
            Finanzplan richtig aufgestellt ist. Bei dieser Maßnahme helfen wir
            Ihnen dabei.
          </p>
        </Box>
        <h6>Marketing</h6>
        <Box>
          <p>
            Marketing ist das Herzstück eines Unternehmens. Wenn Sie gute
            Produkte haben, aber nicht wissen, wie Sie sie vermarkten sollen,
            gewinnen Sie in Ihrem Geschäft nicht. In dieser Maßnahme zeigen wir
            Ihnen alle Marketing-Tools, die Sie benötigen, und helfen Ihnen beim
            Start mit einigen Marketingstrategien, um in Ihrem Geschäft zu
            gewinnen. Vergessen Sie nicht, Social Media ist heute ein riesiges
            Marketinginstrument.
          </p>
        </Box>
        <h6>Existenzgründung - Förderung & Zuschüsse</h6>
        <Box>
          <p>
            Die BA Bildungsakademie ist über Stipendien und finanzielle
            Unterstützung für Existenzgründer und Kleinunternehmen bestens
            informiert. Ein Vorteil, den Sie durch die Teilnahme an unserer
            Maßnahme haben, ist, dass Sie unsere Förder- bzw.
            Förderinformationen nutzen.
          </p>
        </Box>
        <h6>AVGS – Aktivierungsgutschein/ Vermittlungsgutschein</h6>
        <Box>
          <p>
            Wenn Sie Arbeitslosengeld (ALG I oder ALGII) beziehen, können Sie
            für diese Maßnahme ein AVGS erhalten. Fragen Sie Ihren
            Arbeitsvermittler nach einem AVGS und lassen Sie uns beginnen.
          </p>
        </Box>
        <h6>
          Was ist ein Aktivierungsgutschein bzw. ein Vermittlungsgutschein
          (AVGS)?
        </h6>
        <Box>
          <p>
            Mit diesem Gutschein kann anders formuliert eine 100 % geförderte
            Einzelberatung durchgeführt werden. Dadurch können Sie eine Beratung
            für die Jobsuche bzw. Existenzgründung erhalten. D. h. für Sie als
            Teilnehmer fallen keine Kosten an.
          </p>
        </Box>
        <h6>Wer bekommt einen AVGS-Gutschein?</h6>
        <Box>
          <p>
            Sie können einen Aktivierungs- und Vermittlungsgutschein bekommen,
            wenn Sie arbeitslos gemeldet sind. Jedoch entscheidet Ihr
            Arbeitsvermittler darüber, ob Sie einen AVGS Gutschein erhalten.{" "}
          </p>
        </Box>
        <h6>Wie erhöhe ich die Chancen einen AVGS Gutschein zu erhalten?</h6>
        <Box>
          <p>
            Jeder, der bei seiner zuständigen Agentur für Arbeit bzw. seinem
            zuständigen Jobcenter arbeitslos gemeldet ist, hat die Chance auf
            einen Aktivierungs- und Vermittlungsgutschein. Dabei müssen 3
            Kriterien erfüllt sein. Dazu zählt, dass der Anspruch auf
            Arbeitslosengeld gegeben ist. Weiterhin muss der Antragsteller in
            den letzten 3 Monaten vor Antragstellung mindestens 6 Wochen
            arbeitslos sein. Das dritte Kriterium ist, dass der Antragsteller
            noch nicht vermittelt sein darf.{" "}
          </p>
        </Box>
        <h6>
          Wo erhalte ich den Aktivierungsgutschein bzw. Vermittlungsgutschein
          (AVGS)?
        </h6>
        <Box>
          <p>
            Sie müssen den Gutschein demzufolge bei Ihrem Arbeitsvermittler(in)
            beantragen. Entsprechend ist es bei ALG 1 die Agentur für Arbeit
            bzw. das Jobcenter (ALG 2). Eine schriftliche Beantragung wird
            richtigerweise empfohlen. Dazu können Sie gerne mit uns Kontakt
            aufnehmen. Wir helfen Ihnen zudem bei allen anderen Anliegen.
          </p>
          <p>
            Sie haben spezielle Fragen zur Existenzgründungsberatung?
            Kontaktieren Sie uns noch heute und wir beraten Sie
          </p>
        </Box>
      </Container>
    </Section>
  );
};

export default ConsultationSection;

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
