import React from 'react'
import styled from 'styled-components'
import { device } from '../../../public/breakpoints'
import { Divider } from '@mui/material'

const CourseFeatures = () => {
  return (
    <Container>
      <h6> Course Features </h6>
      <Item>
        <p> Module </p> <p>3</p>
      </Item>
      <Divider />
      <Item>
        <p> UE </p> <p>320</p>
      </Item>
      <Divider />
      <Item>
        <p> Dauer </p> <p>3 Monate</p>
      </Item>
      <Divider />
      <Item>
        <p> Qualifikationsstufe </p> <p>Keine</p>
      </Item>
      <Divider />
      <Item>
        <p> Sprache </p> <p>Deutsch</p>
      </Item>
      <Divider />
      <Item>
        <p> Einschätzungen </p> <p>Ja</p>
      </Item>
    </Container>
  );
}

export default CourseFeatures;



// ============== STYLED COMPONENTS ================
const Container = styled.div`
  width: 300px;
  height: fit-content;
  display: flex;
  row-gap: 5px;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 5px;
  padding: 20px 0;
  & h6 {
    margin: 5px 0 10px 0;
    padding-left: 20px;
    opacity: 0.8;
  }
  @media ${device.laptopM} {
    width: 100%;
  }
`;
const Item = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: 1rem;
  padding: 0 25px;
  & p {
    opacity: 0.7;
  }
`;



