import React from 'react'
import styled from 'styled-components';
import { UilArrowRight } from '@iconscout/react-unicons';

const BtnOutlinedDark = ({ text }) => {


  // ================= STYLED COMPONENTS =============
  const Container = styled.button`
  outline: none;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.secondary };
  padding: 16px 50px;
  color: ${({ theme }) => theme.color.secondary };
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  transition: all .4s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 10px;
  &:hover {
    color: ${({ theme }) => theme.color.primary };
    background-color: ${({ theme }) => theme.color.secondary };
    border: 2px solid ${({ theme }) => theme.color.secondary };
  }
  &:active {
    transform: scale(.8);
  }
`
  return (
    <Container>
      <span> {text}</span> <UilArrowRight />
    </Container>
  )
}

export default BtnOutlinedDark;





