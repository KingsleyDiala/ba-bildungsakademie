import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { useRouter } from "next/router";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { UilAngleDown } from "@iconscout/react-unicons";
import { Divider } from "@mui/material";

// Maintne packages
import { Transition, Paper, Button } from "@mantine/core";
import { useClickOutside } from "@mantine/hooks";

// Drop down menu children with links
const more = [
  { linkName: "Registration", link: "/registration" },
  { linkName: "FAQs", link: "/faq" },
  { linkName: "Datenschutz", link: "/datenschutz" },
  { linkName: "Impressum", link: "/impressum" },
];

// ================= FUNCTIONAL COMPONENT ==============

// Matine
const scaleY = {
  in: { opacity: 1, transform: "scaleY(1)" },
  out: { opacity: 0, transform: "scaleY(0)" },
  common: { transformOrigin: "top" },
  transitionProperty: "transform, opacity",
};

const BottomHeader = () => {
  const router = useRouter();
  const currentRoute = router.pathname;
  const path = router.asPath;

  const [opened, setOpened] = useState(false);
  const clickOutsideRef = useClickOutside(() => setOpened(false));

  return (
    <Header>
      <Container>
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

            {/* =============== DROPDOWN ================ */}

            <li>
              <div
                style={{
                  maxWidth: 300,
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  margin: "auto",
                  borderRadius: 10,
                }}
              >
                <div
                  style={{ cursor: "pointer" }}
                  onClick={() => setOpened(true)}
                >
                  BILDUNGSANGEBOTE
                </div>
                <Transition
                  mounted={opened}
                  transition={scaleY}
                  duration={200}
                  timingFunction="ease"
                >
                  {(styles) => (
                    <Paper
                      shadow="md"
                      style={{
                        ...styles,
                        position: "absolute",
                        top: 40,
                        left: -50,
                        right: 0,
                        width: 250,
                        borderRadius: 10,
                      }}
                      ref={clickOutsideRef}
                    >
                      <div className="category">
                        <ul className="categoryUl">
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/sprachen" ||
                                currentRoute === "/kategorie/deutsch" ||
                                currentRoute === "/kategorie/englisch"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Sprachen
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Für Arbeitssuchende & berufstätigen
                            </p> */}
                          </li>
                          <Divider orientation="horizontal" flexItem />
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/weiterbildung"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Weiterbildungen
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Geförderte Weiterbildungen für Arbeitslose.
                            </p> */}
                          </li>
                          <Divider />
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/vermittlungen"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Vermittlungen
                            </p>
                            <ChevronRightIcon />
                          </li>
                          <Divider />
                          <li>
                            <p>Aktivierungscenter</p>
                            <ChevronRightIcon />
                          </li>
                          <Divider />
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/fahrschule"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Fahrschule
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Führerschein für alle Klassen
                            </p> */}
                          </li>
                          <Divider />
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/umschulungen"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Umschulungen
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Einen neuen Berufsabschluss erwerben.
                            </p> */}
                          </li>
                          <Divider />
                          <li>
                            <p
                              className={
                                currentRoute === "/kategorie/coaching"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Coaching
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Potenziale erkennen und entfalten.
                            </p> */}
                          </li>
                          <Divider />
                          <li>
                            <p
                              className={
                                currentRoute === "//kategorie/existenzgrundung"
                                  ? "active link kurse"
                                  : "inActive link kurse"
                              }
                            >
                              Existenzgründung
                            </p>
                            <ChevronRightIcon />
                            {/* <p style={{ fontSize: "11px" }}>
                              Potenziale erkennen und entfalten.
                            </p> */}
                          </li>
                        </ul>
                      </div>
                    </Paper>
                  )}
                </Transition>
              </div>
            </li>

            {/* ==================== END ================= */}
            {/* <li>
              <Link href={"/beratung"}>
                <a
                  className={
                    currentRoute === "/beratung"
                      ? "active link"
                      : "inActive link"
                  }
                >
                  BERATUNG
                </a>
              </Link>
            </li> */}

            <li className="linkHover">
              <a
                className={
                  currentRoute === "/fahrschule" ||
                  currentRoute === "/fahrlehrerausbildung"
                    ? "active link"
                    : "inActive link"
                }
              >
                <span>FAHRSCHULE{<UilAngleDown className="icon" />}</span>
              </a>
              <div className="dropDownMenu">
                <div className="box">
                  <Link href={"/fahrschule"}>
                    <a
                      className={
                        currentRoute === "/fahrschule"
                          ? "active link kurse"
                          : "inActive link kurse"
                      }
                    >
                      Fahrschule
                    </a>
                  </Link>
                  <Divider />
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
                  <Link href={"/veranstaltungen"}>
                    <a
                      className={
                        currentRoute === "/veranstaltungen"
                          ? "active link kurse"
                          : "inActive link kurse"
                      }
                    >
                      Veranstaltungen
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
      </Container>
    </Header>
  );
};

export default BottomHeader;

// ==================== STYLED COMPONENTS =====================
const Header = styled.section`
  display: none;
  transition: all 1s ease;
  width: 100%;
  height: 80px;
  display: grid;
  place-items: center;
  position: fixed;
  z-index: 1;
  background-color: ${({ theme }) => theme.color.primary};
  margin-top: 40px;
  z-index: 10;
  box-shadow: 0px 5px 20px 5px rgba(0, 0, 0, 0.2);
  animation: slideDown 1s forwards;

  @media screen and (max-width: 1261px) {
    height: fit-content;
    padding: 10px 0;
    max-height: 110px;
  }
  @media ${device.tablet} {
    display: none;
  }
  @keyframes slideDown {
    0% {
      top: -10%;
    }

    100% {
      top: 0;
    }
  }
`;
const Container = styled.section`
  width: 90%;
  max-width: 1400px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  & .category {
    padding: 10px 20px;
    background-color: ${({ theme }) => theme.color.accent2};
    border-radius: 10px;
  }
  & .categoryUl {
    padding: 0;
    justify-content: start;
    display: block;
    & li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: pointer;
      margin: 10px 0;
      &:hover {
        transform: none;
        border: none;
        padding: 0;
        padding-left: 5px;
        color: ${({ theme }) => theme.color.lightBlue};
      }
      &:active {
        transform: scale(0.9);
      }
    }
  }
  @media screen and (max-width: 1261px) {
    width: 90%;
  }
`;
const LogoContainer = styled.section`
  opacity: 1;
  display: flex;
  justify-content: center;
  position: relative;
  align-items: center;
  width: 170px;
  height: 60px;
  min-width: 180px;
  transition: all 0.4s ease;
  cursor: pointer;
  &:active {
    transform: scale(0.8);
  }
  & img {
    width: 100%;
    height: auto;
  }
`;

const NavContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 2rem;
  opacity: 1;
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
    color: ${({ theme }) => theme.color.lightBlue} !important;
    &:hover {
      color: ${({ theme }) => theme.color.lightBlue} !important;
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
