import * as React from "react";
import Box from "@mui/material/Box";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import Button from "@mui/material/Button";
import styled from "styled-components";
import { UilBars, UilAngleDown } from "@iconscout/react-unicons";
import Link from "next/link";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MailIcon from "@mui/icons-material/Mail";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";

import {
  UilEstate,
  UilCell,
  UilBookAlt,
  UilComments,
  UilPhone,
  UilEllipsisH,
} from "@iconscout/react-unicons";
import Image from "next/image";

export default function Drawer() {
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };

  const list = (anchor) => (
    <Box
      className="box"
      sx={{
        display: "flex",
        flexDirection: "column",
        rowGap: "1.5rem",
        width: anchor === "top" || anchor === "bottom" ? "auto" : 350,
        padding: "60px 20px",
      }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <div
        style={{ marginTop: "10px", padding: "10px 0px", textAlign: "center" }}
        className="img"
      >
        <Image
          width={180}
          height={160}
          src={"/Logo2.jpg"}
          objectFit="cover"
          blurDataURL="/Logo2.jpg"
          alt="Logo"
          placeholder="blur"
        />
      </div>
      <nav>
        <LinkContainer className="linkContainer">
          <UilEstate className="icon" />
          <Link href={"/startseite"}> Startseite </Link>
        </LinkContainer>

        <LinkContainer className="linkContainer">
          <UilCell className="icon" />
          <Link href={"/uber-uns"}> Über Uns </Link>
        </LinkContainer>

        <LinkContainer className="linkContainer">
          <Content>
            <UilBookAlt className="icon" />
            <div className="flex">
              <p>KURS</p> <UilAngleDown className="arrowDown" />
            </div>
          </Content>
        </LinkContainer>

        <LinkContainer className="linkContainer">
          <UilComments className="icon" />
          <Link href={"/beratung"}> Beratung </Link>
        </LinkContainer>

        <LinkContainer className="linkContainer">
          <UilPhone className="icon" />
          <Link href={"/kontakt"}> Kontakt </Link>
        </LinkContainer>

        <LinkContainer className="linkContainer">
          <UilEllipsisH className="icon" />
          <Link href={"/startseite"}>
            <div>
              <p>MEHR</p> <UilAngleDown className="arrowDown" />
            </div>
          </Link>
        </LinkContainer>
      </nav>
      <Contact>
        <a href="tel:0361/78988101">
          <PhoneIcon className="icon" /> <p>0361/78988101</p>
        </a>
        <a href="mailto:service@ba-bildungsakademie.de">
          <MailIcon className="icon" /> <p>service@ba-bildungsakademie.de</p>
        </a>
        <a
          rel="noreferrer"
          target={"_blank"}
          href="https://www.google.co.uk/maps/dir/50.8443316,10.9417014/ba+bildungsakademie+gmbh/@50.9398643,10.8294348,11z/data=!3m1!4b1!4m9!4m8!1m1!4e1!1m5!1m1!1s0x47a46d6350e2b001:0x2088472a8c05365c!2m2!1d11.0326089!2d51.0076065"
        >
          <LocationOnIcon className="icon" />
          <p>Stotternheimer str. 7, 99086 Erfurt</p>
        </a>
        <Social>
          <Link href={"#"}>
            <WhatsAppIcon />
          </Link>
          <Link href={"#"}>
            <InstagramIcon />
          </Link>
          <Link href={"#"}>
            <LinkedInIcon />
          </Link>
          <Link href={"#"}>
            <FacebookIcon />
          </Link>
        </Social>
      </Contact>
    </Box>
  );

  return (
    <Container>
      <Button onClick={toggleDrawer("left", true)}>
        <UilBars className="hamburger" />
      </Button>
      <SwipeableDrawer
        anchor={"left"}
        open={state["left"]}
        onClose={toggleDrawer("left", false)}
        onOpen={toggleDrawer("left", true)}
      >
        {list("left")}
      </SwipeableDrawer>
    </Container>
  );
}

// ================== STYLED COMPONENT ================
const Container = styled.div`
  & .hamburger {
    width: 35px;
    height: 35px;
    color: ${({ theme }) => theme.color.primary};
    transition: all 0.4s ease;
    &:active {
      transform: scale(0.7);
    }
  }
`;

const LinkContainer = styled.div`
  display: flex;
  width: 100%;
  height: fit-content;
  column-gap: 1rem;
  background-color: ${({ theme }) => theme.color.accent2};
  padding: 5px 20px 5px 0;
  align-items: center;
  border-radius: 67px;
  & a:active {
    background-color: ${({ theme }) => theme.color.accent1};
    transform: scale(0.7);
  }
  & .icon {
    width: 33px;
    height: 30px;
    background-color: ${({ theme }) => theme.color.secondary};
    border-radius: 50%;
    padding: 5px;
    color: ${({ theme }) => theme.color.primary};
  }
  & a {
    position: relative;
    width: 100%;
    transition: all 0.4s ease;
    color: ${({ theme }) => theme.color.secondary};
    text-transform: uppercase;
    &:active {
      padding-left: 30px;
    }
  }
  & div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    & .arrowDown {
      position: relative;
    }
  }
  & .dropdownContainer {
    display: flex;
    flex-direction: column;
    position: relative;
    & .dropdown {
      position: relative;
      background-color: ${({ theme }) => theme.color.accent2};
    }
    & .dropdown li {
      list-style: none;
    }
  }
`;
const Content = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  &.flex {
    display: flex;
    justify-content: space-around;
    align-items: center;
    position: relative;
  }
`;
const Contact = styled.div`
  margin-top: 30%;
  font-size: 0.9;
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 0.5rem;
  & a {
    display: flex;
    column-gap: 0.5rem;
    align-items: center;
  }
  & .icon {
    width: 35px;
    height: 35px;
    color: white;
    background-color: ${({ theme }) => theme.color.secondary};
    padding: 5px;
    border-radius: 5px;
  }
`;
const Social = styled.div`
  margin-top: 1rem;
  display: flex;
  align-items: center;
  column-gap: 1.5rem;
  & * {
    color: white;
    background-color: ${({ theme }) => theme.color.secondary};
    padding: 5px;
    border-radius: 5px;
    width: 35px;
    height: 35px;
  }
`;
