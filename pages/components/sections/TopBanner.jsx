import Image from 'next/image'
import React from 'react'
import styled from 'styled-components'
import { device } from '../../../public/breakpoints'

const TopBanner = ({ text }) => {
  return (
    <Section>
      <div className='gradient'></div>
      <Container>
        <h3>{ text }</h3>
      </Container>
    </Section>
  )
}

export default TopBanner;

// =============== STYLED COMPONENTS ==================
const Section = styled.section`
  position: relative;
  top: 130px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url('/about.jpg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  & .gradient {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(270deg, rgba(6,27,87,0) 21%, rgba(6,27,87,1) 87%);
  }
  @media ${device.tablet} {
    display: none;
  }
`;
const Container = styled.div`
  position: relative;
  height: 100%;
  width: 100%;
  padding: 150px 0;
  & h3 {
    margin: 0;
    font-size: 3rem;
    text-align: center;
    color: ${({ theme }) => theme.color.primary };
  }
`;