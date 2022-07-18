import React from 'react'
import styled from 'styled-components'
import { device } from '../../../public/breakpoints'

const TopBanner = ({ text, image, alt }) => {
  return (
    <Section >
      <div className='img'>
        <img src={image} alt={alt} />
      </div>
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
  overflow: hidden;
  top: 130px;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  & .gradient {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(270deg, rgba(6,27,87,0.1) 21%, rgba(6,27,87,1) 87%);
  }
  & img {
    width: 100%;
    height: auto;
    position: absolute;
    top: 50%;  /* position the top  edge of the element at the middle of the parent */
    left: 50%; /* position the left edge of the element at the middle of the parent */

    transform: translate(-50%, -50%); /* This is a shorthand of
                                         translateX(-50%) and translateY(-50%) */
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