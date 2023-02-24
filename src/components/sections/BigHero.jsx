import Image from "next/image";
import React, { useRef, useState } from "react";
import { useRouter } from "next/router";
import Autoplay from "embla-carousel-autoplay";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import BtnOutlined from "./Btn_Outlined";
import { Carousel } from "@mantine/carousel";
import { createStyles } from "@mantine/core";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";
import { UilAngleDown } from "@iconscout/react-unicons";
import { MegaMenu } from "../component";
import { Divider } from "@mui/material";
import { useWindowScroll } from "@mantine/hooks";
import {
  UilFacebookF,
  UilLinkedin,
  UilWhatsapp,
  UilPhone,
  UilEnvelope,
} from "@iconscout/react-unicons";
import { BottomHeader, TopHeader as UpHeader } from "./index";

const BigHero = () => {
  const autoplay = React.useRef(Autoplay({ delay: 5000 }));
  const router = useRouter();
  const currentRoute = router.pathname;
  const [scroll, scrollTo] = useWindowScroll();

  return (
    <Section>
      {/* <UpHeader />
      <BottomHeader /> */}
      {/* {scroll.y > 140 ? <UpHeader /> : null}
      {scroll.y > 140 ? <BottomHeader /> : null} */}

      {/* =========================== TOP HEADER SECTION ===================== */}
      {/* <TopHeader>
        <TopHeaderContainer>
          <LeftContainer>
            <div>
              <UilPhone size={15} />
              <a href="tel:0361/78988101">0361/78988101</a>
            </div>
            <div>
              <UilEnvelope size={15} />
              <a href="mailto:service@ba-bildungsakademie.de">
                service@ba-bildungsakademie.de
              </a>
            </div>
          </LeftContainer>

          <RightContainer>
            <Link href={"/kontakt"}> Kontakt </Link>
            <Link href={"/impressum"}>Impressum</Link>
            <UilFacebookF size={20} />
            <UilLinkedin size={20} />
            <UilWhatsapp size={20} />
          </RightContainer>
        </TopHeaderContainer>
      </TopHeader> */}

      {/*  ================== BOTTOM HEADER SECTION ================== */}
      {/* <Header>
        <BottomHeaderContainer>
          <LogoContainer>
            <Link href={"/startseite"}>
              <Image
                objectFit="cover"
                placeholder="blur"
                blurDataURL={"/logo1.jpg"}
                layout="fill"
                src="https://media.graphassets.com/glNAkem7SIWgSFiEJ5ie?_gl=1*ljn4ch*_ga*NjMwNTM3MTYuMTY1Nzc4NjAzMA..*_ga_G6FYGSYGZ4*MTY2MzYxNTg4Ny4zOC4xLjE2NjM2MTYwMDUuMjEuMC4w"
                alt="logo"
              />
            </Link>
          </LogoContainer>

          <NavContainer>
            <ul>
              <li>
                <Link href={"/startseite"}>
                  <a
                    className={
                      currentRoute === "/startseite"
                        ? "active link"
                        : "inActive link"
                    }
                  >
                    STARTSEITE
                  </a>
                </Link>
              </li>

              <li>
                <Link href={"/uber-uns"}>
                  <a
                    className={
                      currentRoute === "/uber-uns"
                        ? "active link"
                        : "inActive link"
                    }
                  >
                    ÜBER UNS
                  </a>
                </Link>
              </li>

              <li>
                <Link href={"/kurse"}>
                  <a
                    className={
                      currentRoute === "/kurse"
                        ? "active link kurse"
                        : "inActive link kurse"
                    }
                  >
                    <span>KURSE{<UilAngleDown className="icon" />}</span>
                  </a>
                </Link>
                <div className="megaMenu">
                  <MegaMenu />
                </div>
              </li>

              <li className="linkHover">
                <a
                  className={
                    currentRoute === "/arbeitsvermittlung" ||
                    currentRoute === "/bildungsgutschein"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  <span>VERMITTLUNG{<UilAngleDown className="icon" />}</span>
                </a>
                <div className="dropDownMenu">
                  <div className="box">
                    <Link href={"/fahrlehrerausbildung"}>
                      <a
                        className={
                          currentRoute === "/fahrlehrerausbildung"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Fahrlehrerausbildung
                      </a>
                    </Link>

                    <Divider />

                    <Link href={"/arbeitsvermittlung"}>
                      <a
                        className={
                          currentRoute === "/arbeitsvermittlung"
                            ? "active link"
                            : "inActive link"
                        }
                      >
                        Arbeitsvermittlung
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/bildungsgutschein"}>
                      <a
                        className={
                          currentRoute === "/bildungsgutschein"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Bildungsgutschein
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/anmeldung"}>
                      <a
                        className={
                          currentRoute === "/arbeitsvermittlungsgutschein"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Gutschein beantragen
                      </a>
                    </Link>
                  </div>
                </div>
              </li>

              <li className="linkHover">
                <a
                  className={
                    currentRoute === "/englisch" || currentRoute === "/deutsch"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  <span>SPRACHE{<UilAngleDown className="icon" />}</span>
                </a>
                <div className="dropDownMenu">
                  <div className="box">
                    <Link href={"/deutsch"}>
                      <a
                        className={
                          currentRoute === "/deutsch"
                            ? "active link"
                            : "inActive link"
                        }
                      >
                        Deutsch
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/englisch"}>
                      <a
                        className={
                          currentRoute === "/englisch"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Englisch
                      </a>
                    </Link>
                  </div>
                </div>
              </li>

              <li>
                <Link href={"/kontakt"}>
                  <a
                    className={
                      currentRoute === "/kontakt"
                        ? "active link"
                        : "inActive link"
                    }
                  >
                    KONTAKT
                  </a>
                </Link>
              </li>

              <li className="linkHover">
                <a
                  className={
                    currentRoute === "/faq" ||
                    currentRoute === "/anmeldung" ||
                    currentRoute === "/datenschutz" ||
                    currentRoute === "/impressum"
                      ? "active link"
                      : "inActive link"
                  }
                >
                  <span>MEHR{<UilAngleDown className="icon" />}</span>
                </a>
                <div className="dropDownMenu">
                  <div className="box">
                    <Link href={"/faq"}>
                      <a
                        className={
                          currentRoute === "/beratung"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Beratung
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/beratung"}>
                      <a
                        className={
                          currentRoute === "/faq"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        FAQs
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/anmeldung"}>
                      <a
                        className={
                          currentRoute === "/anmeldung"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Anmeldung
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/datenschutz"}>
                      <a
                        className={
                          currentRoute === "/datenschutz"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Datenschutz
                      </a>
                    </Link>

                    <Divider />
                    <Link href={"/impressum"}>
                      <a
                        className={
                          currentRoute === "/impressum"
                            ? "active link kurse"
                            : "inActive link kurse"
                        }
                      >
                        Impressum
                      </a>
                    </Link>
                  </div>
                </div>
              </li>
            </ul>
          </NavContainer>
        </BottomHeaderContainer>
      </Header> */}

      {/* ============================= CAROUSEL SECTION ======================= */}
      <Carousel
        align={"center"}
        sx={{ flex: 1 }}
        withIndicators
        height={"100%"}
        width={"100%"}
        mx="auto"
        styles={{
          indicator: {
            marginBottom: "5%",
            width: 12,
            height: 4,
            transition: "width 250ms ease",
            "&[data-active]": {
              width: 40,
            },
          },
        }}
        plugins={[autoplay.current]}
        nextControlIcon={<ArrowForwardIcon size={16} />}
        previousControlIcon={<ArrowBackIcon size={16} />}
        controlSize={50}
        withControls
        controlsOffset="xl"
        loop
      >
        <Carousel.Slide style={{ position: "relative" }}>
          <Image
            alt="slider picture"
            layout="fill"
            placeholder="blur"
            objectFit="cover"
            blurDataURL="/assets/slider-2.jpg"
            src={"/assets/slider-2.jpg"}
          />
          <TextContainer>
            <h1>
              WEITERBILDUNG <br /> <span>BEGINNT HIER</span>
            </h1>
            <p>
              Die BA Bildungsakademie GmbH ist eine Einrichtung, die sich um die
              fachlichen Belange von Privat- und Geschäftsleuten kümmert.
            </p>
            <BtnOutlined
              link={"/weiterbildung"}
              color={"primary"}
              text={"Mehr Erfahren"}
            />
          </TextContainer>
        </Carousel.Slide>
        {/* Carousel 2 */}
        <Carousel.Slide style={{ position: "relative" }}>
          <Image
            alt="slider photo 2"
            layout="fill"
            placeholder="blur"
            objectFit="cover"
            blurDataURL="/assets/hero3.jpeg"
            src={"/assets/hero3.jpeg"}
          />
          <Overlay></Overlay>
          <TextContainer>
            <h1>
              Wir Sind Ihr <br /> <span>Fahrlehrer</span>
            </h1>
            <p>
              Vom PKW führerschein, über den Motorradführerschein, bis hin zum
              ASF Seminar, ist alles möglich.
            </p>
            <BtnOutlined
              link={"/weiterbildung"}
              color={"primary"}
              text={"Mehr Erfahren"}
            />
          </TextContainer>
        </Carousel.Slide>

        {/* Carousel 3 */}
        <Carousel.Slide style={{ position: "relative" }}>
          <Image
            alt="slider photo 3"
            layout="fill"
            placeholder="blur"
            objectFit="cover"
            blurDataURL="/assets/hero 2.jpg"
            src={"/assets/hero 2.jpg"}
          />
          <Overlay></Overlay>
          <TextContainer>
            <h1>
              Wir Sind Ihr <br /> <span>Arbeitsvermittler</span>
            </h1>
            <p>
              Suchen Sie einen neuen Job? Wir stellen den Kontakt zwischen Ihnen
              als Bewerber/in und den Arbeitgeber/innen her!
            </p>
            <BtnOutlined
              link={"/weiterbildung"}
              color={"primary"}
              text={"Mehr Erfahren"}
            />
          </TextContainer>
        </Carousel.Slide>
        {/* Carousel 4 */}
        <Carousel.Slide style={{ position: "relative" }}>
          <Image
            alt="slider 4"
            layout="fill"
            placeholder="blur"
            objectFit="cover"
            blurDataURL="/assets/hero4.jpg"
            src={"/assets/hero4.jpg"}
          />
          <Overlay></Overlay>
          <TextContainer>
            <h1>
              Wir Sind Ihre <br /> <span>Pflege</span>
            </h1>
            <p>
              Ob es sich um Hilfe bei der medizinischen und häuslichen
              Versorgung der Patienten handelt oder darum, für die Patienten da
              zu sein, unser Dienst wird mit größter Sorgfalt und Aufmerksamkeit
              für unsere Kunden erbracht.
            </p>
            <BtnOutlined
              link={"/weiterbildung"}
              color={"primary"}
              text={"Mehr Erfahren"}
            />
          </TextContainer>
        </Carousel.Slide>
      </Carousel>
      <svg
        className="svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#fff"
          fillOpacity="1"
          d="M0,224L48,208C96,192,192,160,288,154.7C384,149,480,171,576,192C672,213,768,235,864,213.3C960,192,1056,128,1152,96C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </Section>
  );
};

export default BigHero;

// ==================== STYLED COMPONENTS =====================

const Section = styled.section`
  top: 100px;
  overflow: hidden;
  width: 100%;
  height: 1000px;
  display: flex;
  position: relative;
  & img {
    position: absolute;
    z-index: -1;
  }
  & .svg {
    position: absolute;
    bottom: -5%;
    left: 0;
    z-index: 1;
  }
  @media (min-height: 1000px) {
    height: 95vh;
  }
  @media ${device.tablet} {
    display: none;
  }
`;

const TextContainer = styled.div`
  position: relative;
  width: 40%;
  height: fit-content;
  padding: 20px 0;
  position: absolute;
  color: ${({ theme }) => theme.color.primary};
  top: 30%;
  left: 10%;
  z-index: 4;
  & p {
    width: 100%;
    line-height: 25px;
    margin-bottom: 30px;
    opacity: 0.8;
  }
  & h1 {
    text-transform: uppercase;

  }
  @media ${device.laptop} {
    top: 35%;
    & h1 {
      font-size: 3rem;
    }
  }
  @media ${device.tablet} {
    top: 20%;
  }
`;

// ================== TOP HEADER COMPONENTS ===================
const TopHeader = styled.section`
  position: absolute;
  top: 20px;
  left: 0;
  flex: 1;
  overflow: hidden;
  width: 100%;
  height: 40px;
  display: grid;
  place-items: center;
  z-index: 10;
  @media ${device.tablet} {
    display: none;
  }
`;
const TopHeaderContainer = styled.div`
  width: 90%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 0;
`;
const LeftContainer = styled.div`
  display: flex;
  column-gap: 2rem;
  color: aliceblue;
  transition: color 0.4s ease;
  & div {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 10px;
  }
  * {
    font-size: 0.9rem;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
    }
    &:active {
      transition: all 0.4s ease;
      transform: scale(0.8);
    }
  }
`;
const RightContainer = styled.div`
  color: aliceblue;
  display: flex;
  column-gap: 1rem;
  transition: all 0.3s ease;
  * {
    font-size: 0.9rem;
    &:hover {
      color: ${({ theme }) => theme.color.accent1};
      cursor: pointer;
    }
    &:active {
      transition: all 0.4s ease;
      transform: scale(0.8);
    }

    @media ${device.laptop} {
      display: none;
    }
  }
`;

// ==================== BOTTOM HEADER COMPONENT =====================
const Header = styled.section`
  width: 100%;
  flex: 1;
  position: absolute;
  top: 20px;
  left: 0;
  height: 90px;
  display: grid;
  place-items: center;
  z-index: 1;
  background-color: transparent;
  margin-top: 40px;
  z-index: 10;
  color: ${({ theme }) => theme.color.primary};

  @media screen and (max-width: 1261px) {
    height: fit-content;
    padding: 10px 0;
    max-height: 110px;
  }
  @media ${device.tablet} {
    display: none;
  }
`;
const BottomHeaderContainer = styled.section`
  width: 90%;
  max-width: 1232px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  @media screen and (max-width: 1261px) {
    width: 90%;
  }
`;
const LogoContainer = styled.section`
  display: flex;
  justify-content: center;
  position: relative;
  align-items: center;
  width: 150px;
  height: 50px;
  transition: all 0.4s ease;
  opacity: 0.8;
  border-radius: 10px;
  cursor: pointer;
  &:active {
    transform: scale(0.8);
  }
  & img {
    width: 100%;
    border-top-right-radius: 10px;
    border-bottom-left-radius: 10px;
    height: auto;
  }
`;

const NavContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 2rem;
  & a {
    transition: all 0.4s ease;
    &:active {
      transform: scale(0.8);
    }
  }
  & ul {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 2rem;
    list-style: none;
    flex-wrap: wrap;
    row-gap: 1rem;
  }
  & .megaMenu {
    display: none;
  }
  & li {
    font-size: 1rem;
    transition: all 0.2s ease;
    &:hover {
      transform: scale(1.03);
      color: ${({ theme }) => theme.color.secondary};
      border-bottom: 2px solid ${({ theme }) => theme.color.secondary};
      padding-bottom: 2px;
    }
  }
  & .active {
    color: ${({ theme }) => theme.color.accent1};
    &:hover {
      color: ${({ theme }) => theme.color.lightBlue};
    }
  }

  & .dropDownMenu {
    width: 270px;
    position: absolute;
    display: none;
    right: -3rem;
    top: 1rem;
    padding-top: 1.5rem;
    border-radius: 10px;
    animation: swipeInDropdown 0.3s forwards;

    @keyframes swipeInDropdown {
      from {
        right: -9rem;
        opacity: 0;
      }
      to {
        right: -5rem;
        opacity: 1;
      }
    }
  }

  & .box {
    display: inline-flex;
    flex-direction: column;
    row-gap: 0.8rem;
    background-color: ${({ theme }) => theme.color.accent2};
    padding: 20px 25px;
    width: 270px;
    border-radius: 10px;
    & a {
      transition: all 0.4s ease;
    }
    & a:hover {
      padding-left: 10px;
      color: ${({ theme }) => theme.color.lightBlue};
    }
    & a:active {
      transform: scale(0.8);
    }
  }

  & .linkHover:hover {
    cursor: pointer;
  }

  & .linkHover:hover .dropDownMenu {
    display: inline-flex;
  }

  & ul li:hover .megaMenu {
    display: flex;
    row-gap: 1rem;
  }
  & span {
    display: flex;
    justify-content: center;
    align-items: center;
  }

  @media ${device.laptop} {
    column-gap: 1.5rem;
  }
`;

const Overlay = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: rgb(3, 184, 205);
  background: linear-gradient(
    270deg,
    rgba(3, 184, 205, 0.13351278011204482) 0%,
    rgba(8, 153, 173, 0.09149597338935578) 20%,
    rgba(8, 144, 176, 0.3604035364145658) 44%,
    rgba(6, 76, 125, 0.9038209033613446) 80%,
    rgba(4, 33, 69, 1) 100%
  );
  z-index: 2;
`;
