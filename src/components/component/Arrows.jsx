import React from 'react'
import styled from 'styled-components'
import { UilAngleRightB, UilAngleLeftB } from '@iconscout/react-unicons'
import { device } from '../../../public/breakpoints'

// RIGHT ARROW
export const ArrowRight = () => {
  return (
    <Container>
      <UilAngleRightB />
    </Container>
  )
}

// LEFT ARROW
export const ArrowLeft = () => {
  return (
    <Container>
      <UilAngleLeftB />
    </Container>
  )
}




// =================== STYLED COMPONENT ==================
const Container = styled.div`
  transition: all 1s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3px;
  background-color: ${({ theme }) => theme.color.secondary2};
  color: ${({ theme }) => theme.color.primary};
  border-radius: 5px;
  &:active {
    transform: scale(0.8);
  }
  @media ${device.tablet} {
    &:active {
      transform: none;
    }
  }
`;