import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import styled from 'styled-components'
import logo from '../../../public/assests/logo.png';
import { device } from '../../../public/breakpoints';
import { useRouter } from 'next/router';

// ================= FUNCTIONAL COMPONENT ==============

const BottomHeader = () => {
  const router = useRouter();
  const currentRoute = router.pathname;

  return (
    <Header>
      <Container>
        <LogoContainer>
          <Link href={'/startseite'}>
            <img src='/assests/logo.png' alt='logo' />
          </Link>
        </LogoContainer>
        <NavContainer>
          <Link
            href={'/startseite'}
          >
            <a className={currentRoute === '/startseite' ? 'active' : 'inActive'}>Startseite</a>
          </Link>

          <Link
            href={'/uber-uns'}>
            <a className={currentRoute === '/uber-uns' ? 'active' : 'inActive'} >Über uns</a>
          </Link>

          <Link
            href={'/kurse'}
          >
            <a className={currentRoute === '/kurse' ? 'active' : 'inActive'}>Kurse</a>
          </Link>

          <Link
            href={'/beratung'}
          >
            <a className={currentRoute === '/beratung' ? 'active' : 'inActive'}>Beratung</a>
          </Link>

          <Link
            href={'/kontakt'}
          >
            <a className={currentRoute === '/kontakt' ? 'active' : 'inActive'}>Kontakt</a>
          </Link>

          <Link
            href={'/'}
          >
            Mehr
          </Link>

        </NavContainer>
      </Container>
    </Header>
  )
}

export default BottomHeader;



// ==================== STYLED COMPONENTS =====================
const Header = styled.section`
  overflow: hidden;
  width: 100%;
  height: 90px;
  display: grid;
  place-items: center;
  position: fixed;
  z-index: 1;
  background-color: ${({ theme }) => theme.color.primary };
  margin-top: 40px;
  z-index: 10;

  @media ${ device.tablet } {
    display: none;
  }
`
const Container = styled.section`
  width: 80%;
  max-width: 1232px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`
const LogoContainer = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 60px;
  height: 60px;
  transition: all .4s ease;
  &:hover {
    transform: scale(1.04);
    cursor: pointer;
  }
  &:active {
    transform: scale(.8);
  }
  & img {
    width: 100%;
    height: auto;
  }
`

const NavContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 2rem;
  & * {
    font-size: 1rem;
    text-transform: uppercase;
    transition: all .2s ease;
    &:hover {
      transform: scale(1.03);
      color: ${({ theme }) => theme.color.secondary };
      border-bottom: 2px solid ${({ theme }) => theme.color.secondary };
      padding-bottom: 2px;
    }
    &:active {
      transform: scale(.8);
    }
  }
  & .active {
    border-bottom: 2px solid ${({ theme }) => theme.color.secondary };
    padding-bottom: 2px;
  }

  @media ${ device.laptop } {
      column-gap: 1.5rem;
    }

`