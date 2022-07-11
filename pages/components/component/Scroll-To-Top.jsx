import React from 'react'
import ScrollToTop from 'react-scroll-up';
import styled from 'styled-components';
import { UilAngleUp } from '@iconscout/react-unicons';

const style = {
  position: 'fixed',
  bottom: 30,
  right: 46,
  cursor: 'pointer',
  transitionDuration: '0.2s',
  transitionTimingFunction: 'linear',
  transitionDelay: '0s',
  width: '55px',
  height: '55px',
  backgroundColor: '#e8f5fd',
  borderRadius: '50%',
  boxShadow: '1px 2px 10px 2px rgba(0, 0, 0, .2)',
  zIndex: '10',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',

}

const ScrollToTopButton = () => {
  return (
    <Container>
      <ScrollToTop easing='easeInOutExpo' duration={2500} style={style} showUnder={30} >
        <UilAngleUp className='icon' />
      </ScrollToTop>
    </Container>
  )
}

export default ScrollToTopButton;


// ============ STYLED COMPONENTS ===============
const Container = styled.div`
  & .icon {
    color: ${({ theme }) => theme.color.secondary2 };
    width: 30px;
    height: 30px;
  }
`;