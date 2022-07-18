import Image from "next/image";
import Link from "next/link";
import React from "react";
import styled from "styled-components";
import logo from "../../../public/assets/logo.png";
import { device } from "../../../public/breakpoints";
import { useRouter } from "next/router";
import { Dropdown, MegaMenu } from "../component/index";
import { UilAngleDown } from "@iconscout/react-unicons";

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
            <img src="/assets/logo.png" alt="logo" />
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
              <>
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
              </>
            </li>
            <li>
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
            <li>
              <Link href={"/"}>
                <a className="link">MEHR</a>
              </Link>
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
  width: 100%;
  height: 90px;
  display: grid;
  place-items: center;
  position: fixed;
  z-index: 1;
  background-color: ${({ theme }) => theme.color.primary};
  margin-top: 40px;
  z-index: 10;

  @media ${device.tablet} {
    display: none;
  }
`;
const Container = styled.section`
  width: 80%;
  max-width: 1232px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
const LogoContainer = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 60px;
  height: 60px;
  transition: all 0.4s ease;
  &:hover {
    transform: scale(1.04);
    cursor: pointer;
  }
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
  & a {
    transition: all .4s ease;
    &:active {
      transform: scale(.8);
    }
  }
  & ul {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 2rem;
    list-style: none;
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
    border-bottom: 2px solid ${({ theme }) => theme.color.lightBlue};
    padding-bottom: 2px;
    color: ${({ theme }) => theme.color.lightBlue};
    &:hover {
      border: 0;
      padding: 0;
      color: ${({ theme }) => theme.color.lightBlue};
    }
  }

  & ul li:hover .megaMenu {
    display: flex;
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
