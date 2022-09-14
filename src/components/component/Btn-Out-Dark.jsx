import React from 'react'
import styled from 'styled-components';
import { UilArrowRight } from '@iconscout/react-unicons';
import Link from 'next/link';
import { device } from '../../../public/breakpoints';

const BtnOutlinedDark = ({ text, link }) => {

  return (
    <Container href={link}>
      <Link href={link}>
        <>
          <span>{text}</span> <UilArrowRight />
        </>
      </Link>
    </Container>
  )
}

export default BtnOutlinedDark;




  // ================= STYLED COMPONENTS =============
  const Container = styled.button`
    outline: none;
    background-color: transparent;
    border: 2px solid ${({ theme }) => theme.color.secondary};
    padding: 16px 50px;
    color: ${({ theme }) => theme.color.secondary};
    border-radius: 10px;
    cursor: pointer;
    font-size: 15px;
    transition: all 0.4s ease;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 10px;
    &:hover {
      color: ${({ theme }) => theme.color.primary};
      background-color: ${({ theme }) => theme.color.secondary};
      border: 2px solid ${({ theme }) => theme.color.secondary};
    }
    &:active {
      transform: scale(0.8);
    }
    @media ${device.tablet} {
      &:active {
        transform: none;
      }
    }
  `;