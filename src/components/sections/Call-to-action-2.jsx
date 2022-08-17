import React from 'react';
import styled from 'styled-components';
import BtnOutlined from './Btn_Outlined';
import { device } from '../../../public/breakpoints';

const CallToAction2 = () => {
  return (
    <Section>
      <div className='gradient'></div>
      <Container>
        <h5> LERNEN MIT UNS BEGINNEN </h5>
        <h2> VERBESSERN SIE IHRE FÄHIGKEITEN MIT DEN BESTEN 
          KURSE </h2>
        <BtnOutlined link={'/kurse'} text={'Jetzt loslegen'} />
      </Container>
    </Section>
  )
}

export default CallToAction2;




// ================== STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 130px;
  height: fit-content;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url("/callToAction.jpg");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  & .gradient {
    position: absolute;
    height: 100%;
    width: 100%;
    background-image: radial-gradient(
      circle,
      #0b3574,
      #004581,
      #00558c,
      #006596,
      #18759e
    );
    opacity: 0.9;
  }
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  width: 60%;
  height: fit-content;
  padding: 100px 0;
  z-index: 1;
  text-align: center;
  color: ${({ theme }) => theme.color.primary};
  & h2 {
    line-height: 3.5rem;
    font-size: 3rem;
    margin: 1rem 0 3rem 0;
  }
  & h5 {
    margin: 0;
    font-family: "Robot";
  }
  @media ${device.laptopM} {
    width: 80%;
  }
  @media ${device.tablet} {
    padding: 80px 0;
    width: 90%;
    & h5 {
      font-size: 20px;
    }
    & h2 {
      font-size: 33px;
      margin: 1rem 0 1rem 0;
    }
  }
  @media ${device.mobileL} {
    & h5 {
      font-size: 1rem;
    }
    & h2 {
      font-size: 2rem;
    }
  }
`;