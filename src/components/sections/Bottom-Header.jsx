import Image from "next/image";
import Link from "next/link";
import React from "react";
import styled from "styled-components";
import logo from "../../../public/assets/logo.png";
import { device } from "../../../public/breakpoints";
import { useRouter } from "next/router";
import { Dropdown, MegaMenu } from "../component/index";
import { UilAngleDown } from "@iconscout/react-unicons";
import { Divider } from "@mui/material";

// Drop down menu children with links
const more = [
  { linkName: "Registration", link: "/registration" },
  { linkName: "FAQs", link: "/faq" },
  { linkName: "Datenschutz", link: "/datenschutz" },
  { linkName: "Impressum", link: "/impressum" },
];

// ================= FUNCTIONAL COMPONENT ==============

const BottomHeader = () => {
  const router = useRouter();
  const currentRoute = router.pathname;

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
                    currentRoute === "/bildungsgutschein" ||
                    currentRoute === '/fahrlehrerausbildung'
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
                    currentRoute === "/impressum" ||
                    currentRoute === '/veranstaltungen' ||
                    currentRoute === '/beratung'
                    ? "active link"
                    : "inActive link"
                }
              >
                <span>MEHR{<UilAngleDown className="icon" />}</span>
              </a>
              <div className="dropDownMenu">
                <div className="box">
                  <Link href={"/beratung"}>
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
  width: 80%;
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
    color: ${({ theme }) => theme.color.lightBlue};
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
