import React from 'react'
import styled from 'styled-components'
import logo from '../../../public/assests/logo.png'
import { UilBars } from '@iconscout/react-unicons'
import Image from 'next/image'
import { device } from '../../../public/breakpoints'
import Drawer from '../component/Drawer'

const MobileHeader = () => {
  return (
    <Header>
      <Container>
        <Image src={logo} height={45} width={45} />
        <Drawer />
      </Container>
    </Header>
  )
}

export default MobileHeader;

// ===================== STYLED COMPONENTS ===================
const Header = styled.section`
  display: none;
  width: 100%;
  background-color: ${({ theme }) => theme.color.secondary };
  z-index: 10;
  position: fixed;
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
  @media ${device.tablet} {
    display: block;
  }
`;
const Container = styled.div`
  padding: 25px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
