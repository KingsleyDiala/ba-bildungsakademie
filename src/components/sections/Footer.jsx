import Link from 'next/link'
import React from 'react'
import styled from 'styled-components'
import { device } from '../../../public/breakpoints'
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import FacebookIcon from "@mui/icons-material/Facebook";


const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <Section>
      <TopFooter>
        <Container>
          <LinkContainer>
            <Link href={"/impressum"}>Impressum</Link>
            <Link href={"/datenschutz"}>Datenschutz</Link>
            <Link href={"/kontakt"}>Kontakt</Link>
          </LinkContainer>
          <SocialContainer>
            <Link href={'#'}>
              <WhatsAppIcon />
            </Link>
            <Link href={'#'}>
              <InstagramIcon />
            </Link>
            <Link href={'#'}>
              <TelegramIcon />
            </Link>
            <Link href={'#'}>
              <FacebookIcon />
            </Link>
          </SocialContainer>
        </Container>
      </TopFooter>
      <BottomFooter>
        <p>
          Copyright BA Bildungsakademie GmbH © {year}. Alle Rechte vorbehalten
        </p>
      </BottomFooter>
    </Section>
  );
}

export default Footer;




// ====================== STYLED COMPONENTS =================
const Section = styled.footer`
  display: flex;
  justify-content: center;
  align-items: center;
  height: fit-content;
  width: 100%;
  flex-direction: column;
`;
const TopFooter = styled.footer`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #59bbac;
`;
const Container = styled.div`
  padding: 30px 0;
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  column-gap: 2rem;
  row-gap: 1.5rem;
  @media ${device.mobileL} {
    justify-content: center;
  }
`;
const LinkContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 2rem;
  flex-wrap: wrap;
  row-gap: 0.4rem;
  & a {
    transition: all 0.2s ease;
  }
  & a:hover {
    text-decoration: underline;
    color: ${({ theme }) => theme.color.primary};
  }
  @media ${device.mobileL} {
    &a:hover {
      color: ${({ theme }) => theme.color.secondary};
    }
  }
`;
const SocialContainer = styled.div`
  display: flex;
  column-gap: 1rem;
  cursor: pointer;
  & * {
    transition: all 0.1s ease;
  }
  & *:hover {
    color: ${({ theme }) => theme.color.primary};
    transform: scale(1.1);
  }
  @media ${device.mobileL} {
    &*:hover {
      transform: none;
    }
  }
`;
const BottomFooter = styled.footer`
  padding: 30px;
  width: 100%;
  height: 60px;
  background-color: ${({ theme }) => theme.color.secondary};
  display: flex;
  justify-content: center;
  align-items: center;
  & p {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.color.primary};
    text-align: center;
  }
  @media ${device.mobileL} {
    padding: 45px 10px;
    }
`;
