import Link from 'next/link';
import React from 'react'
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import HomeIcon from "@mui/icons-material/Home";
import GroupsIcon from "@mui/icons-material/Groups";
import PolicyIcon from "@mui/icons-material/Policy";
import Image from 'next/image';

const Header = () => {
  return (
    <Section>
      <Container>
        <LogoContainer>
          <Image
            width='160px'
            height={60}
            objectFit='fill'
            src="https://media.graphassets.com/glNAkem7SIWgSFiEJ5ie?_gl=1*ljn4ch*_ga*NjMwNTM3MTYuMTY1Nzc4NjAzMA..*_ga_G6FYGSYGZ4*MTY2MzYxNTg4Ny4zOC4xLjE2NjM2MTYwMDUuMjEuMC4w"
            alt="Logo"
          />
        </LogoContainer>

        <Nav>
          <ul>
            <li>
              <Link href={"/"}>
                <>
                  <HomeIcon />
                  Startseite
                </>
              </Link>
            </li>
            <li>
              <Link href={"/uber-uns"}>
                <>
                  <GroupsIcon />
                  Über uns
                </>
              </Link>
            </li>
            <li>
              <Link href={"/impressum"}>
                <>
                  <PolicyIcon />
                  Impressum
                </>
              </Link>
            </li>
          </ul>
        </Nav>
      </Container>
    </Section>
  );
}

export default Header;




// ====================== STYLED COMPONENTS ==============
const Section = styled.header`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 80px;
  position: fixed;
  z-index: 10;
  background-color: ${({ theme }) => theme.color.primary};
  box-shadow: 0px 5px 20px 10px rgba(0, 0, 0, 0.1);
  @media screen and (max-width: 424px) {
    height: fit-content;
  }
`;
const Container = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 80%;
  max-width: 1232px;
  height: 100%;
  @media ${device.laptop} {
    width: 85%;
  }
  @media ${device.tablet} {
    width: 95%;
    justify-content: center;
  }

`;
const LogoContainer = styled.div`
  & img {
    width: 160px;

  }
  @media ${device.tablet} {
    display: none;
  }
`;
const Nav = styled.nav`
  width: 60%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  & ul {
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: 3rem;
    flex-wrap: wrap;
    padding: 0;
  }
  & li {
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: .5rem;
  }
  & a {
    cursor: pointer;
  }
  @media ${device.laptop} {
    width: 80%;
  }
  @media ${device.tablet} {
    width: 100%;
    & ul {
      column-gap: 1.5rem;
    }
  }

`;