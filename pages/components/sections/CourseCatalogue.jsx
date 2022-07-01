import React from 'react'
import styled from 'styled-components'
import CourseCard from '../component/Course-Card'
import { device } from '../../../public/breakpoints'
import course from '../../../public/course.jpg'

const CourseCatalogue = () => {
  return (
    <Section>
      <Container>
        <TopContainer>
          <p> 14 Kurse gefunden </p>
          <FilterContainer></FilterContainer>
        </TopContainer>
        <MiddleContainer>
          {
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,13].map((item, index) => (
              <CourseCard category={'Coaching'} title={'Bewerbungstraining'} image={course} alt='man signing document' index={index} />
            ))
          }
        </MiddleContainer>
        <BottomContainer></BottomContainer>
      </Container>
    </Section>
  )
}

export default CourseCatalogue;


// =================== STYLED COMPONENTS =====================
const Section = styled.section`
  position: relative;
  top: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const Container = styled.div`
  width: 1232px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
`;
const TopContainer = styled.div``;
const FilterContainer = styled.div``;
const MiddleContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: start;
  align-items: center;
  gap: 2rem;
`;
const BottomContainer = styled.div``;
