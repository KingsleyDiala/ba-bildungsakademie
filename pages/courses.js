import React from 'react'
import styled from 'styled-components';
import { Button } from '@mui/material';
import course from '../public/assests/'

const Courses = () => {
  return (
    <CoursesContainer>
      <Container>
        <TopContainer>
          <h3> Browse our Top Courses </h3>
          <p> Our course Grid </p>
        </TopContainer>
        <MiddleContainer>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item, index) => return (
            <Item key={index}>
            <ImageContainer></ImageContainer>
            <TextContainer>
              <p>Category</p>
              <h6> Motivational Coaching </h6>
            </TextContainer>
          </Item>
          ) )}
        </MiddleContainer>
        <BottomContainer>
          <Button variant='contained' />
        </BottomContainer>
      </Container>
    </CoursesContainer>
  )
}

export default Courses;



// ==================== STYLED COMPONENTS =================