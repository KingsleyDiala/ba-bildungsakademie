import React from "react";
import styled from "styled-components";
import Link from "next/link";
import { device } from "../../../public/breakpoints";

const TopFooter = () => {
  return (
    <Section>
      <Container>
        <ContactContainer>
          <h5> KONTAKT </h5>
          <p>
            <a
              rel="noreferrer"
              target={"_blank"}
              href="https://www.google.co.uk/maps/dir/50.8443316,10.9417014/ba+bildungsakademie+gmbh/@50.9398643,10.8294348,11z/data=!3m1!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x47a46d6350e2b001:0x2088472a8c05365c!2m2!1d11.0326089!2d51.0076065"
            >
              Stotternheimer str. 7, 99086 <br /> Erfurt Thüringen Germany
            </a>
          </p>
          <a href="tel:+(+49-160%20944%20820%2049"> 0361/78988101 </a>
          <a href="mailto:service@ba-bildungsakademie.de">
            service@ba-bildungsakademie.de
          </a>
        </ContactContainer>

        <QuickLinksContainer>
          <h5> Schnelle Links </h5>
          <Link href={"/uber-uns"}> Über uns </Link>
          <Link href={"/kontakt"}> Kontakt </Link>
          <Link href={"/faq"}> FAQs </Link>
          <Link href={"/veranstaltungen"}> Veranstaltungen </Link>
        </QuickLinksContainer>

        <CourseContainer>
          <h5> kategorien </h5>
          <Link href="/kategorie/coaching"> Maßnahmen </Link>
          <Link href="/kategorie/fahrschule">Fahrschule</Link>
          <Link href="/kategorie/englisch"> Englisch </Link>
          <Link href="/kategorie/geschaftlich"> Geschäftlich </Link>
        </CourseContainer>

        <UsefulLinks>
          <h5> Nützliche Links </h5>
          <Link href={"/datenschutz"}> Datenschutz </Link>
          <Link href={"/impressum"}> Impressum </Link>
          <Link href={"/datenschutzeinstellungen"}>Datenschutzeinstellung</Link>
        </UsefulLinks>
      </Container>
    </Section>
  );
};

export default TopFooter;

//================ STYLED COMPONENTS ==================
const Section = styled.section`
  overflow: hidden;
  position: relative;
  width: 100%;
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.color.secondary};
  top: 120px;
  @media ${device.tablet} {
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    top: 97px;
  }
`;
const Container = styled.div`
  color: ${({ theme }) => theme.color.primary};
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 100px 0;
  width: 80%;
  max-width: 1232px;
  column-gap: 2rem;
  & div {
    display: flex;
    flex-direction: column;
    row-gap: 1rem;
    flex: 1;
  }
  & h5 {
    margin: 0 0 2rem 0;
    opacity: 0.9;
  }
  & a {
    opacity: 0.7;
    transition: all 0.4s ease;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
      padding-left: 10px;
    }
    &:active {
      transform: scale(0.8);
    }
  }
  & p {
    opacity: 0.7;
  }
  @media ${device.laptop} {
    width: 90%;
  }
  @media ${device.tablet} {
    flex-wrap: wrap;
    column-gap: 4rem;
    row-gap: 4rem;
    padding: 80px 0;
    & h5 {
      margin: 0;
    }
  }
`;
const ContactContainer = styled.div``;
const QuickLinksContainer = styled.div``;
const CourseContainer = styled.div``;
const UsefulLinks = styled.div``;
