import React from 'react'
import EastIcon from '@mui/icons-material/East';
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';

const FourSection = () => {
  return (
    <Section>
      <Container>
        <h1> 404 </h1>
        <h4> ES TUT UNS LEID, SEITE NICHT GEFUNDEN </h4>
        <p> Leider konnte die von Ihnen gesuchte Seite nicht gefunden werden. Möglicherweise ist sie vorübergehend nicht verfügbar, wurde verschoben oder existiert nicht mehr. Überprüfen Sie die von Ihnen eingegebene Url auf Fehler und versuchen Sie es erneut. </p>
        <a href='http://localhost:3000/startseite'> Zurück zur Startseite <EastIcon /> </a>
      </Container>
    </Section>
  )
}

export default FourSection;


// ================== STYLED COMPONENTS =================
const Section = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 130px;
`;
const Container = styled.div`
  padding: 100px 0;
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 2rem;
  color: ${({ theme }) => theme.color.secondary };
  & h1 {
    font-size: 10rem;
    margin: 0;
  }
  & h4 {
    margin: 0;
    text-align: center;
  }
  & p {
    text-align: center;
  }
  & a {
    display: flex;
    justify-content: center;
    align-items: center;
    column-gap: 1rem;
    font-weight: 500;
    transition: all .4s ease;
    &:hover {
      transform: scale(1.02);
    }
    &:active {
      transform: scale(.8);
    }
  }
  @media ${device.mobileL} {
    width: 90%;
  }
`;