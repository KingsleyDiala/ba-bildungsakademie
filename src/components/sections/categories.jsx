import React from "react";
import styled from "styled-components";
import { CategoryCard } from "../component/index";
import { Carousel } from "@mantine/carousel";
import { ArrowLeft, ArrowRight } from "../component/index";
import Autoplay from "embla-carousel-autoplay";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { device } from "../../../public/breakpoints";

const Categories = () => {
  const autoplay = React.useRef(Autoplay({ delay: 4000 }));
  return (
    <Section>
      <Container>
        <h5>Kategorien durchsuchen</h5>
        <h3>Entdecken Sie unsere Kategorien</h3>
        <Wrapper>
          <Carousel
            withIndicators
            height={350}
            slideSize="25%"
            slideGap="lg"
            breakpoints={[
              { maxWidth: "md", slideSize: "50%" },
              { maxWidth: "sm", slideSize: "100%", slideGap: 0 },
            ]}
            loop={true}
            align="start"
            plugins={[autoplay.current]}
            nextControlIcon={<ArrowForwardIcon size={16} />}
            previousControlIcon={<ArrowBackIcon size={16} />}
            controlSize={50}
            withControls
            controlsOffset="sm"
            styles={{
              indicator: {
                backgroundColor: "lIghtBlue",
                marginBottom: "-30px",
                width: 12,
                height: 4,
                transition: "width 250ms ease",
                "&[data-active]": {
                  width: 40,
                },
              },
            }}
          >
            <Carousel.Slide>
              <CategoryCard
                title={"Aktivierungscenter"}
                text={"6 + Angebote verfügbar"}
                src={"/assets/icons/aktivierung.png"}
                as="/kategorie/aktivierungscenter"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Weiterbildung"}
                text={"22 + Angebote verfügbar"}
                src={"/assets/icons/weiterbildung.png"}
                as="/kategorie/weiterbildung"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Vermittlung"}
                text={"2 + Angebote verfügbar"}
                src={"/assets/icons/vermittlung.png"}
                as="/kategorie/arbeitsvermittlung"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Sprachen"}
                text={"11 + Angebote verfügbar"}
                src={"/assets/icons/sprache.png"}
                as="/kategorie/sprache"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Fahrschule"}
                text={"4 + Angebote verfügbar"}
                src={"/assets/icons/fahrschule.png"}
                as="/kategorie/fahrschule"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Umschulungen"}
                text={"2 + Angebote verfügbar"}
                src={"/assets/icons/umschulung.png"}
                as="/kategorie/umschulung"
                href={"/kategorie/[kategorie]"}
              />
            </Carousel.Slide>
            <Carousel.Slide>
              <CategoryCard
                title={"Alle Kategorie"}
                text={"30 + Angebote verfügbar"}
                src={"/assets/icons/existenzgrundung.png"}
                href="/kurse"
              />
            </Carousel.Slide>
          </Carousel>
        </Wrapper>
      </Container>
    </Section>
  );
};

export default Categories;

const Section = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Container = styled.div`
  width: 80%;
  height: fit-content;
  max-width: 1232px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  padding: 100px 0 0px 0;
  & h4 {
    margin: 0;
  }
  & h5 {
    margin: 0;
    text-decoration: underline;
    text-align: center;
    font-weight: 900;
    opacity: 0.8;
    color: ${({ theme }) => theme.color.secondary2};
  }
  & h3 {
    margin: 0;
    text-align: center;
    margin-bottom: 3rem;
  }
  & p {
    margin-bottom: 2rem;
    opacity: 0.8;
  }
  @media ${device.laptop} {
    width: 85%;
  }
  @media ${device.tablet} {
    width: 90%;
  }
  @media ${device.mobileL} {
    & h4 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
  }
  @media ${device.mobileS} {
    width: 90%;
  }
`;
const Wrapper = styled.div`
  display: flex;
  width: 100%;
  height: fit-content;
  column-gap: 2rem;
  justify-content: space-between;
  align-items: center;
`;
const Box = styled.div`
  padding: 50px;
  width: 48%;
  display: flex;
  height: 500px;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  row-gap: 1rem;
  background-color: ${({ theme }) => theme.color.primary};
  border-radius: 20px;
  transition: all 0.5s ease;
  &:hover {
    -webkit-box-shadow: 7px 10px 20px -3px rgba(0, 0, 0, 0.17);
    -moz-box-shadow: 7px 10px 20px -3px rgba(0, 0, 0, 0.17);
    box-shadow: 7px 10px 20px -3px rgba(0, 0, 0, 0.2);
  }
`;
const ImageContainer = styled.div`
  width: 130px;
  height: 130px;
  position: relative;
  transition: all 0.4s ease;
  margin-bottom: 1rem;
`;
const StudentButton = styled.button`
  padding: 20px 80px;
  background-color: ${({ theme }) => theme.color.secondary};
  border-radius: 3rem;
  font-size: 1rem;
  cursor: pointer;
  color: ${({ theme }) => theme.color.primary};
`;
const TeacherButton = styled.button`
  padding: 20px 80px;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.secondary};
  border-radius: 3rem;
  font-size: 1rem;
  cursor: pointer;
`;
