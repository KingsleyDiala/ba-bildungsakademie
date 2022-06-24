import React from 'react'
import styled from 'styled-components';
import BtnContained from './Btn_Contained';
import Image from 'next/image';
import courseImage from '../../../public/assests/course.jpg';

const CourseGrid = () => {
  return (
    <CoursesContainer>
      <Container>


        <TopContainer>
          <h3> Stöbern Sie in den Top-Kursen </h3>
          <p> Unser Kursangebot </p>
        </TopContainer>


        <MiddleContainer>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item, index) => (
            <Item key={index}>
              <ImageContainer className='item'>
                <Image alt='man signing documents' src={courseImage} layout={'fill'} objectFit={'cover'} />
            </ImageContainer>
            <TextContainer>
              <p>Category</p>
              <h6> Motivational Coaching </h6>
            </TextContainer>
          </Item>
          ) )}
        </MiddleContainer>


        <BottomContainer>
          <BtnContained text={'Alle Kurse ansehen'} />
        </BottomContainer>


      </Container>
    </CoursesContainer>
  )
}

export default CourseGrid;



// ==================== STYLED COMPONENTS =================
const CoursesContainer = styled.section`
  top: 130px;
  position: relative;
  height: fit-content;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`
const Container = styled.div`
  padding: 100px 0;
  max-width: 1132px;
  width: 85%;
  height: 85%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 5rem;
`
const TopContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  & p {
    opacity: .8rem;
    color: ${({ theme }) => theme.color.secondary2 };
  }
`
const MiddleContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  width: 100%;
  height: fit-content;
  flex-wrap: wrap;
`
const Item = styled.div`
  height: 340px;
  width: 23%;
  border-radius: 0.3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, .1);
  transition: all .5s ease;
  &:hover {
    box-shadow: 5px 9px 10px 2px rgba(0, 0, 0, .2);
    & .item {
      transform: scale(1.05);
      transition: all .2s ease;
      transition: all .5s ease;
      &::after {
        content: '';
        width: 100%;
        height: 100%;
        background: rgba(6,27,87,.5);
        position: absolute;
        transition: all .4s ease;
      }
    }
  }
`
const ImageContainer = styled.div`
  width: 100%;
  height: 60%;
  background-color: antiquewhite;
  overflow: hidden;
  position: relative;
  transition: all .5s ease;
  cursor: pointer;
  &:active {
    transform: scale(.8);
  }
`
const TextContainer = styled.div`
  width: 100%;
  height: 40%;
  padding: 20px;
  & h6 {
    margin-top: .3rem;
    font-weight: 500;
    font-size: 1.1rem;
    opacity: .7;
    cursor: pointer;
    transition: all .2s ease;
    &:active {
      transform: scale(.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2 };
    }
  }
  & p {
    font-size: .9rem;
    font-weight: 400;
    opacity: .7;
    color: ${({ theme }) => theme.color.lightBlue};
    cursor: pointer;
    transition: all .2s ease;
    &:active {
      transform: scale(.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2 };
    }
  }
`
const BottomContainer = styled.div``