import React from 'react';
import styled from 'styled-components';
import BtnOutlinedDark from '../component/Btn-Out-Dark';


const CallToAction = () => {
  return (
    <Section>
      <Container>
        <InnerContainer>
          <TextContainer>
            <h3> VERBESSERN SIE IHRE SPRACHKENNTNISSE MIT DEM BESTEN KURS </h3>
            <p>  Lernen Sie mit uns </p>
          </TextContainer>
          <ButtonContainer>
            <BtnOutlinedDark text={'JETZT LOSLEGEN'} />
          </ButtonContainer>
        </InnerContainer>
      </Container>
    </Section>
  )
}

export default CallToAction;


// =================== STYLED COMPONENTS ================
const Section = styled.section`
  position: relative;
  top: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px;
`;
const Container = styled.div`
  max-width: 1232px;
  width: 90%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  background-color: #fafafa;
  box-shadow: 4px 4px 15px 7px rgba(0, 0, 0, 0.1);
`;
const InnerContainer = styled.div`
  background-color: ${({ theme }) => theme.color.primary };
  padding: 9% 5%;
  display: flex;
  justify-content: space-between;
  column-gap: 2rem;
  align-items: center;
  border-left: 6px solid ${({ theme }) => theme.color.secondary };
  box-shadow: 10px 4px 15px 7px rgba(0, 0, 0, 0.1);
`;
const TextContainer = styled.div`
  width: 70%;
  & h3 {
    margin-top: 0;
    margin-bottom: 1rem;
    font-size: 2.1rem;
  }
  & p {
    opacity: .6;
  }
`;
const ButtonContainer = styled.div`
`;