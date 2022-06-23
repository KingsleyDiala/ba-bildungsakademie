import React from 'react'
import styled from 'styled-components';

const BtnOutlined = ({ text, color }) => {


  // ================= STYLED COMPONENTS =============
  const Container = styled.button`
  outline: none;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.primary };
  padding: 16px 50px;
  color: ${({ theme }) => theme.color.primary };
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: all .4s ease;
  font-weight: 500;
  &:hover {
    color: ${({ theme }) => theme.color.secondary };
    background-color: ${({ theme }) => theme.color.primary };
    border: 2px solid ${({ theme }) => theme.color.secondary2 };
  }
  &:active {
    transform: scale(.8);
  }
`
  return (
    <Container>
      {text}
    </Container>
  )
}

export default BtnOutlined;





