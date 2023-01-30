import React from 'react'
import styled from 'styled-components';
import Link from 'next/link';

const BtnContained = ({ link, text }) => {
  return (
    <Link href={link}>
      <Container>{text}</Container>
    </Link>
  );
}

export default BtnContained;




// ================= STYLED COMPONENTS =============
  const Container = styled.button`
  outline: none;
  background-color: ${({ theme }) => theme.color.secondary };
  border: 2px solid ${({ theme }) => theme.color.secondary };
  padding: 16px 50px;
  color: ${({ theme }) => theme.color.primary };
  border-radius: 25px;
  cursor: pointer;
  font-size: 15px;
  transition: all .3s ease;
  font-weight: 500;
  &:hover {
    color: ${({ theme }) => theme.color.secondary };
    background-color: transparent;
    border: 2px solid ${({ theme }) => theme.color.secondary };
    box-shadow: 3px 3px 15px 5px rgba(0, 0, 0, 0.1) ;
  }
  &:active {
    transform: scale(.8);
  }
`





