import React from 'react'
import styled from 'styled-components';
import BtnDarkOutline from './Btn_Dark_Out';
import { UilComments, UilBookReader, UilUserArrows, UilUserMd } from '@iconscout/react-unicons'

const OurMethod = () => {
  return (
    <Method>
      <Container>
        <LeftContainer>
          <h3> Unsere Lehrmethode </h3>
          <p className='top'> Striving to make language learning a more beautiful, fun and interactive process. </p>
          <p className='bottom'> BA Academy is the perfect institution for you. We offer you tailor-made language training that is tailored exclusively to your individual and business needs. Our many years of experience in the training and coaching of non-native-speaking English and German-speaking specialists make our success. </p>
          <BtnDarkOutline text={'Mehr Erfahren'} />
        </LeftContainer>
        <RightContainer>

          <Item className='margin-top'>
            <UilComments size={70} />
            <p> Kommunikativer Ansatz </p>
          </Item>

          <Item className='hover2'>
            <UilBookReader size={70} />
            <p> Authentische Lernmaterialien und Umgebung </p>
          </Item>

          <Item className='hover2' >
            <UilUserArrows size={70} />
            <p> Studentenzentrierter Unterricht </p>
          </Item>

          <Item className='margin-bottom'>
            <UilUserMd size={70}  />
            <p> Integrated Grammar Instruction </p>
          </Item>

        </RightContainer>
      </Container>
    </Method>
  )
}

export default OurMethod;



// =================== STYLED COMPONENTS ===================
const Method = styled.div`
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Container = styled.div`
  max-width: 1232px;
  width: 80%;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  column-gap: 3rem;
  justify-content: space-between;
  align-items: center;
`;
const LeftContainer = styled.div`
  height: fit-content;
  padding: 30px 0;
  width: 47%;
  & h3 {
    font-size: 2.6rem;
  }
  & p {
    line-height: 1.5rem;
    font-size: 1.08rem;
  }
  & .top {
    margin-bottom: 3rem;
    font-weight: 600;
    opacity: 0.7;
  }
  & .bottom {
    opacity: .7;
    margin-bottom: 3rem;
  }
`;
const RightContainer = styled.div`
  width: 48%;
  height: fit-content;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  position: relative;
  column-gap: 2rem;
  & .margin-top {
    margin-top: 4rem;
  }
  & .margin-bottom {
    margin-bottom: 4rem;
  }
`;
const Item = styled.div`
  height: 250px;
  width: 40%;
  max-width: 230px;
  background-color: ${({ theme }) => theme.color.secondary};
  border-radius: 5px;
  color: ${({ theme }) => theme.color.primary};
  padding: 40px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 1.5rem;
  transition: all .4s ease;
  & p {
    font-size: 1.2rem;
    font-weight: 500;
  }
  &:hover {
    background-color: ${({ theme }) => theme.color.accent1 };
    color: ${({ theme }) => theme.color.secondary };
  }
  &.hover2 {
    &:hover {
      background-color: ${({ theme }) => theme.color.accent2 };
    color: ${({ theme }) => theme.color.secondary };
    }
  }
`;
