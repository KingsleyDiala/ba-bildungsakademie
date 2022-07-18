import React from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import { Divider } from '@mui/material';
import Link from 'next/link';
const Dropdown = ({ categories, highlights}) => {
  return (
    <Container>
      <BoxLeft>
        <TopContainer>
          <Categories>
            <h5>Categories</h5>
          </Categories>
          <Highlights>
            <h5>Highlights</h5>
          </Highlights>
        </TopContainer>
        <BottomContainer></BottomContainer>
      </BoxLeft>
      <BoxRight></BoxRight>
    </Container>
  )
}

export default Dropdown;



// =================== STYLED COMPONENTS =====================
const Container = styled.div`
  width: fit-content;
  height: fit-content;
  padding: 30px;
  position: absolute;
  top: calc(100% + 2.5rem);
`;
const BoxLeft = styled.div``;
const BoxRight = styled.div``;
const TopContainer = styled.div``;
const Categories = styled.div``;
const Highlights = styled.div``;
const BottomContainer = styled.div``;