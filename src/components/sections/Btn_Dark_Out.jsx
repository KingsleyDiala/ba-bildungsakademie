import React from 'react'
import styled from 'styled-components';
import Link from 'next/link';

const BtnDarkOutline = ({ text, link }) => {

  return (
    <Container>
      <Link href={link}>{text}</Link>
    </Container>
  );
}

export default BtnDarkOutline;




  // ================= STYLED COMPONENTS =============
  const Container = styled.button`
  outline: none;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.secondary };
  padding: 16px 50px;
  color: ${({ theme }) => theme.color.secondary };
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: all .4s ease;
  font-weight: 500;
  &:hover {
    color: ${({ theme }) => theme.color.primary };
    background-color: ${({ theme }) => theme.color.secondary };
    border: 2px solid ${({ theme }) => theme.color.secondary };
  }
  &:active {
    transform: scale(.8);
  }
`




