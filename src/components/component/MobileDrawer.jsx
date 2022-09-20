import { Drawer, useMantineTheme, Burger } from "@mantine/core";
import { useState, useRef } from "react";
import styled from "styled-components";
import { UilBars, UilAngleDown, UilAngleRight, UilEstate, UilCell, UilBookAlt, UilComments, UilPhone, UilEllipsisH } from "@iconscout/react-unicons";
import Link from "next/link";
import Image from "next/image";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MailIcon from "@mui/icons-material/Mail";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import CategoryIcon from "@mui/icons-material/Category";
import KeyboardBackspaceIcon from "@mui/icons-material/KeyboardBackspace";
import { elementAcceptingRef } from "@mui/utils";
import DescriptionIcon from "@mui/icons-material/Description";


const MobileDrawer = () => {
  const [burgerOpened, setBurgerOpened] = useState(false);
  const [opened, setOpened] = useState(false);
  const theme = useMantineTheme();
  const title = opened ? "Close navigation" : "Open navigation";

  // Set active and inactive states to true or false
  const [courseContainer, setCourseContainer] = useState(false)
  const [vermittlung, setVermittlung] = useState(false)
  const [language, setLanguage] = useState(false)
  const [more, setMore] = useState(false)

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
          <nav>
            <LinkContainer className="linkContainer">
              <UilEstate className="icon" />
              <Link href={"/startseite"}> Startseite </Link>
            </LinkContainer>

            <LinkContainer className="linkContainer">
              <UilCell className="icon" />
              <Link href={"/uber-uns"}> Über Uns </Link>
            </LinkContainer>

            <LinkContainer
              onClick={() => setCourseContainer(true)}
              id="kurse"
              className="linkContainer"
            >
              <UilBookAlt className="icon" />
              <Link href={"#"}>
                <div>
                  <p>KURSE</p> <UilAngleRight className="arrowDown" />
                </div>
              </Link>
            </LinkContainer>

            {/* ====== COURSE SUBMENU NAVIGATION ======== */}
            <SubMenuContainer className={courseContainer ? "active" : null}>
              <p onClick={() => setCourseContainer(false)} id="back">
                <KeyboardBackspaceIcon /> Zurück
              </p>
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/deutsch`}>
                <a>{<CategoryIcon />} Deutsch</a>
              </Link>
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/englisch`}>
                <a>{<CategoryIcon />} Englisch</a>
              </Link>
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/coaching`}>
                <a>{<CategoryIcon />} Coaching</a>
              </Link>
              <Link
                href={"/kategorie/[kategorie]"}
                as={`/kategorie/geschaftlich`}
              >
                <a>{<CategoryIcon />} Geschäftlich</a>
              </Link>
              <Link
                href={"/kategorie/[kategorie]"}
                as={`/kategorie/vermittlung`}
              >
                <a>{<CategoryIcon />} VERMITTLUNG</a>
              </Link>
              <Link
                href={"/kategorie/[kategorie]"}
                as={`/kategorie/fahrschule`}
              >
                <a>{<CategoryIcon />} Fahrschule</a>
              </Link>
            </SubMenuContainer>

            <LinkContainer
              onClick={() => setVermittlung(true)}
              className="linkContainer"
            >
              <UilComments className="icon" />
              <Link href={"#"}>
                <div>
                  <p>VERMITTLUNG</p>
                  <UilAngleRight className="arrowDown" />
                </div>
              </Link>
            </LinkContainer>

            {/* ====== VERMITTLUNG SUBMENU NAVIGATION ======== */}
            <SubMenuContainer className={vermittlung ? "active" : null}>
              <p onClick={() => setVermittlung(false)} id="back">
                <KeyboardBackspaceIcon /> Zurück
              </p>
              <Link href={"/fahrlehrerausbildung"}>
                <a>{<DescriptionIcon />} Fahrlehrerausbildung</a>
              </Link>
              <Link href={"/arbeitsvermittlung"}>
                <a>{<DescriptionIcon />} Arbeitsvermittlung</a>
              </Link>
              <Link href={"/bildungsgutschein"}>
                <a>{<DescriptionIcon />} Bildungsgutschein</a>
              </Link>
              <Link href={"/anmeldung"}>
                <a>{<DescriptionIcon />} Gutschein beantragen</a>
              </Link>
            </SubMenuContainer>

            <LinkContainer
              onClick={() => setLanguage(true)}
              className="linkContainer"
            >
              <UilComments className="icon" />
              <Link href={"#"}>
                <div>
                  <p>SPRACHE</p>
                  <UilAngleRight className="arrowDown" />
                </div>
              </Link>
            </LinkContainer>

            {/* ====== SPRACHE SUBMENU NAVIGATION ======== */}
            <SubMenuContainer className={language ? "active" : null}>
              <p onClick={() => setLanguage(false)} id="back">
                <KeyboardBackspaceIcon /> Zurück
              </p>
              <Link href={"/fahrlehrerausbildung"}>
                <a>{<DescriptionIcon />} Englisch</a>
              </Link>
              <Link href={"/arbeitsvermittlung"}>
                <a>{<DescriptionIcon />} Deutsch</a>
              </Link>
            </SubMenuContainer>

            <LinkContainer className="linkContainer">
              <UilPhone className="icon" />
              <Link href={"/kontakt"}> Kontakt </Link>
            </LinkContainer>

            <LinkContainer
              onClick={() => setMore(true)}
              className="linkContainer"
            >
              <UilEllipsisH className="icon" />
              <Link href={"/startseite"}>
                <div>
                  <p>MEHR</p> <UilAngleRight className="arrowDown" />
                </div>
              </Link>
            </LinkContainer>

            {/* ====== MEHR SUBMENU NAVIGATION ======== */}
            <SubMenuContainer className={more ? "active" : null}>
              <p onClick={() => setMore(false)} id="back">
                <KeyboardBackspaceIcon /> Zurück
              </p>
              <Link href={"/beratung"}>
                <a>{<DescriptionIcon />} Beratung</a>
              </Link>
              <Link href={"/faq"}>
                <a style={{ textTransform: "none" }}>
                  {<DescriptionIcon />} FAQs
                </a>
              </Link>
              <Link href={"/anmeldung"}>
                <a>{<DescriptionIcon />} Anmeldung</a>
              </Link>
              <Link href={"/datenschutz"}>
                <a>{<DescriptionIcon />} Datenschutz</a>
              </Link>
              <Link href={"/impressum"}>
                <a>{<DescriptionIcon />} Impressum</a>
              </Link>
            </SubMenuContainer>
          </nav>
          {/* <Social>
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
          </Social> */}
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
  & nav {
    display: flex;
    flex-direction: column;
    row-gap: 1rem;
    position: relative;
    align-items: center;
    & .active {
    left: 0;
    opacity: 1;
  }
  }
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
const SubMenuContainer = styled.div`
  position: absolute;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  padding: 20px 0;
  width: 100%;
  height: 100%;
  top: 0;
  left: 110%;
  opacity: 0;
  background-color: ${({ theme }) => theme.color.primary};
  z-index: 1;
  transition: all 0.4s ease;
  & p {
    display: flex;
    align-items: center;
    column-gap: 10px;
  }
  & a {
    padding: 10px;
    border-radius: 25px;
    text-transform: uppercase;
    background-color: ${({ theme }) => theme.color.accent2};
    display: flex;
    column-gap: 15px;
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

