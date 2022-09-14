import { Drawer, useMantineTheme, Burger } from "@mantine/core";
import { useState } from "react";
import styled from "styled-components";
import { UilBars, UilAngleDown, UilEstate, UilCell, UilBookAlt, UilComments, UilPhone, UilEllipsisH } from "@iconscout/react-unicons";
import Link from "next/link";
import Image from "next/image";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MailIcon from "@mui/icons-material/Mail";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";

const MobileDrawer = () => {
  const [burgerOpened, setBurgerOpened] = useState(false);
  const [opened, setOpened] = useState(false);
  const theme = useMantineTheme();
  const title = opened ? "Close navigation" : "Open navigation";
  return (
    <>
      <Drawer
        overlayColor={
          theme.colorScheme === "dark"
            ? theme.colors.dark[9]
            : theme.colors.gray[2]
        }
        overlayOpacity={0.55}
        overlayBlur={3}
        opened={opened}
        onClose={() => setOpened(false)}
        title=""
        padding="xl"
        size="xl"
      >
        <Container>
          <div
            style={{
              marginTop: "10px",
              padding: "10px 0px",
              textAlign: "center",
            }}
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
          <LinkContainer className="linkContainer">
            <UilEstate className="icon" />
            <Link href={"/startseite"}> Startseite </Link>
          </LinkContainer>

          <LinkContainer className="linkContainer">
            <UilCell className="icon" />
            <Link href={"/uber-uns"}> Über Uns </Link>
          </LinkContainer>

          <LinkContainer className="linkContainer">
            <UilBookAlt className="icon" />
            <Link href={"/kurse"}>
              <div>
                <p>KURSE</p> <UilAngleDown className="arrowDown" />
              </div>
            </Link>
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
        </Container>
      </Drawer>

      <Burger
        color="white"
        opened={opened}
        onClick={() => {
          setBurgerOpened((o) => !o);
          setOpened(true);
        }}
        title={title}
      />
    </>
  );
}

export default MobileDrawer;


// ======================= STYLED COMPONENTS ===================
const Container = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 10px;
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
  display: flex;
  align-items: center;
  column-gap: 1.5rem;
  position: fixed;
  bottom: 5%;
  & * {
    color: white;
    background-color: ${({ theme }) => theme.color.secondary};
    padding: 5px;
    border-radius: 5px;
    width: 35px;
    height: 35px;
  }
`;

