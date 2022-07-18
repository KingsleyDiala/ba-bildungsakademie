import React from 'react'
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { UilAngleDown } from '@iconscout/react-unicons'

const FAQSection = ({ faqs }) => {
  return (
    <Section>
      <Container>
        <h4> Einige der am häufigsten gestellten Fragen </h4>
        {
          faqs.map((item, index) => (
            <Accordion
              className='box'
              key={index}
            >
              
              <AccordionSummary
                className='question'
          expandIcon={<UilAngleDown className='angleDown' />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
                <Typography > {item.question} </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
                  {item.answer.text === null ? 'nothing yet' : item.answer.text }
          </Typography>
        </AccordionDetails>
      </Accordion>
          ))
        }
      </Container>
    </Section>
  )
}

export default FAQSection;



// ====================  STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 130px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: fit-content;
`;
const Container = styled.div`
  padding: 100px 0;
  width: 80%;
  height: fit-content;
  max-width: 1232px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  & h4 {
    margin: 0 0 3rem 0;
    text-align: center;
  }
  & .box {
    border-radius: 10px;
  }
  & .question {
    border-radius: 10px;
    transition: all 0.2s ease;
    background-color: ${({ theme }) => theme.color.accent2};
    &:hover {
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
      & .angleDown {
        color: ${({ theme }) => theme.color.primary};
      }
    }
    &:active {
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
    }
  }
  @media ${device.tablet} {
    width: 90%;
  }
  @media ${device.mobileL} {
    padding-top: 60px;
  }
`;