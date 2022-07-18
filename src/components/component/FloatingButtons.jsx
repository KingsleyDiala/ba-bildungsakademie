import React from 'react'
import { Tooltip, ScrollToTopButton } from './index'
import styled from 'styled-components'

const FloatingButtons = () => {
  return (
    <Container>
      <Tooltip />
      <ScrollToTopButton />
    </Container>
  )
}

export default FloatingButtons;



// ================== STYLED COMPONENTS ==================
const Container = styled.div`
  background-color: beige;
  width: 60px;
  height: fit-content;
  padding: 10px 0;
  position: fixed;
  bottom: 30px;
  right: 46px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 10;
  row-gap: 2rem;
  & * {
    margin: 0;
    padding: 0;
    left: 0;
    right: 0;
    top: 0;
    right: 0;
  }
`;