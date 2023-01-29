import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { useRouter } from "next/router";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { UilAngleDown } from "@iconscout/react-unicons";
import { Divider } from "@mui/material";

// Import category menu components
import {
  Sprachen,
  Fahrschule,
  Aktivierungscenter,
  Existenzgrundung,
  Umschulungen,
  Vermittlungen,
  Weiterbildungen,
  Coaching,
} from "../util";

// MUI
import {
  UilFacebookF,
  UilLinkedin,
  UilWhatsapp,
  UilPhone,
  UilEnvelope,
} from "@iconscout/react-unicons";

// Icon
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";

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
      <TopContainer>
        <div className="container">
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
          <LeftContainer>
            <div>
              <UilPhone size={15} />
              <a href="tel:0361/78988101">0361/78988101</a>
            </div>
            <Divider flexItem orientation="vertical" />
            <div>
              <UilEnvelope size={15} />
              <a href="mailto:service@ba-bildungsakademie.de">
                service@ba-bildungsakademie.de
              </a>
            </div>
          </LeftContainer>
        </div>
      </TopContainer>
      <BottomContainer>
        <div className="container">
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
                    <span>
                      BILDUNGSANGEBOTE {<UilAngleDown className="icon" />}
                    </span>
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
                              <Sprachen />
                            </li>
                            <Divider orientation="horizontal" flexItem />
                            <li>
                              <Weiterbildungen />
                            </li>
                            <Divider />
                            <li>
                              <Vermittlungen />
                            </li>
                            <Divider />
                            <li>
                              <Aktivierungscenter />
                            </li>
                            <Divider />
                            <li>
                              <Fahrschule />
                            </li>
                            <Divider />
                            <li>
                              <Umschulungen />
                            </li>
                            <Divider />
                            <li>
                              <Existenzgrundung />
                            </li>
                            <Divider />
                            <li>
                              <Link href={"/kurse"}>
                                <div
                                  style={{
                                    width: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  Alle Agebote <ChevronRightIcon />
                                </div>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </Paper>
                    )}
                  </Transition>
                </div>
              </li>

              {/* ==================== END ================= */}

              <li>
                <Link href={"/veranstaltungen"}>
                  <a
                    className={
                      currentRoute === "/veranstaltungen"
                        ? "active link"
                        : "inActive link"
                    }
                  >
                    EVENTS
                  </a>
                </Link>
              </li>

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

              {/* <li className="linkHover">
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
              </li> */}

              <li>
                <Link passHref href={"http://www.ba-fahrschule.de"}>
                  <a target={"_blank"} rel="noopener noreferrer">
                    FAHRSCHULE
                  </a>
                </Link>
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
                    currentRoute === "/impressum" ||
                    currentRoute === "/beratung"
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
          <RightContainer>
            <Link href={"/kontakt"}> Kontakt </Link>
            <Link href={"/impressum"}>Impressum</Link>
            <Link passHref href={"https://www.facebook.com/BABildungsakademie"}>
              <a target={"_blank"} rel="noopner noreferrer">
                <UilFacebookF size={20} />
              </a>
            </Link>
            <Link
              passHref
              href={
                "https://www.linkedin.com/company/ba-english-communication-training-gmbh/"
              }
            >
              <a target={'_blank'} rel='noopener noreferrer'>
                <UilLinkedin size={20} />
              </a>
            </Link>
            <Link
              passHref
              href={
                "https://l.facebook.com/l.php?u=https%3A%2F%2Fapi.whatsapp.com%2Fsend%3Fphone%3D%252B4915151198222%26fbclid%3DIwAR0rj0TBr56kdV0gUzHk3Celxzspe-IHNheKgasM9mRhIusZ9nNCiOTli98&h=AT3VPj3S4WXw_aITkV-GLXtsiIYfKraO751wOrbE6DeZXuckzrxc-UuOVIqaZw16X_TjOMoMA_F7TnxveYbOKlixyzkvV7N9IgU0kgNQCuRkaPkR7Fx6ks-eiWvY0w64h9U-ZAZsyfJzC-75ZcREjWCwZdM"
              }
            >
              <a target={"_blank"} rel="noopener noreferrer">
                <UilWhatsapp size={20} />
              </a>
            </Link>
          </RightContainer>
        </div>
      </BottomContainer>
    </Header>
  );
};

export default BottomHeader;

// ==================== STYLED COMPONENTS =====================
const Header = styled.section`
  transition: all 1s ease;
  width: 100%;
  height: fit-content;
  display: grid;
  place-items: center;
  position: fixed;
  z-index: 1;
  background-color: ${({ theme }) => theme.color.primary};
  z-index: 10;
  box-shadow: 0px 5px 20px 5px rgba(0, 0, 0, 0.2);
  animation: slideDown 1s forwards;

  @media screen and (max-width: 1261px) {
    height: fit-content;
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
const TopContainer = styled.section`
  width: 100%;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  & .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 80%;
    max-width: 1232px;
  }
`;
const BottomContainer = styled.section`
  height: 50px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.color.secondary};
  & .container {
    width: 80%;
    max-width: 1400px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    & .category {
      padding: 10px 30px;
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
        color: ${({ theme }) => theme.color.secondary};
        &:hover {
          transform: none;
          border: none;
          padding: 0;
          color: ${({ theme }) => theme.color.lightBlue};
        }
      }
    }
    @media screen and (max-width: 1421px) {
      width: 95%;
    }
  }
  @media screen and (max-width: 940px) {
    height: fit-content;
    padding: 10px 0;
  }
`;
const LogoContainer = styled.div`
  opacity: 1;
  position: relative;
  width: 170px;
  height: 50px;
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
const LeftContainer = styled.div`
  display: flex;
  column-gap: 2rem;
  color: aliceblue;
  transition: color 0.4s ease;
  color: ${({ theme }) => theme.color.secondary};
  & div {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 10px;
  }
  * {
    font-size: 0.9rem;
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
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

    @media screen and (max-width: 1211px) {
      display: none;
    }
  }
`;

const NavContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 2rem;
  opacity: 1;
  position: relative;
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
    margin: 0;
    position: relative;
  }
  & .megaMenu {
    display: none;
  }
  & li {
    font-size: 1rem;
    transition: all 0.2s ease;
    color: ${({ theme }) => theme.color.primary};
    &:hover {
      color: ${({ theme }) => theme.color.primary};
      border-bottom: 2px solid ${({ theme }) => theme.color.primary};
      padding-bottom: 2px;
    }
  }
  & .active {
    color: ${({ theme }) => theme.color.secondary2};
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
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
    color: ${({ theme }) => theme.color.secondary};
    @keyframes swipeInDropdown {
      from {
        right: -13rem;
        opacity: 0;
      }
      to {
        right: -9rem;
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
