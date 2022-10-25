import React from 'react';
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import { EventCard, BtnOutDark } from '../component';
import Link from 'next/link';
import BtnContained from './Btn_Contained';
import { Space } from '@mantine/core';

const Events = ({ events, title, itemNumber = 100, btnText }) => {
  const upcomingEvents = []
  const pastEvents = []

  const today = new Date();
  // Upcoming events
  const CheckForUpcomingEvents = events.map(event => {
    const date = new Date(event.dateAndTime) >= today;
    if (date) {
      upcomingEvents.push(event);
    };
  });
  // Past events
  const checkForPastEvents = events.map(event => {
    const date = new Date(event.dateAndTime) < today;
    if (date) {
      pastEvents.push(event);
    }
  });

  console.log(upcomingEvents);

  return (
    <Section>
      <Container>
        {title ? <h3>{title}</h3> : null}
        {upcomingEvents
          .slice(0, itemNumber)
          .map((event, index) => (
            <EventCard event={event} key={index} />
          ))}
        {btnText ? (
          <>
            <Space h={"lg"} />
            <BtnContained text={btnText} link={"/veranstaltungen"} />
          </>
        ) : null}
      </Container>
    </Section>
  );
}

export default Events;


// ================= STYLED COMPONENT ===================
const Section = styled.section`
  position: relative;
  top: 130px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: fit-content;
  @media ${device.tablet} {
    top: 60px;
  }
  @media ${device.mobileL} {
    top: 40px;
  }
`;
const Container = styled.div`
  padding: 100px 0;
  max-width: 1140px;
  width: 80%;
  height: fit-content;
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 2.5rem;
  align-items: center;
  justify-content: center;
  & h3 {
    width: 60%;
    text-align: center;
    opacity: 0.9;
    margin-bottom: 3rem;
    color: ${({ theme }) => theme.color.secondary};
  }
  @media ${device.desktop} {
    width: 90%;
  }
  @media ${device.tablet} {
    & h3 {
      width: 90%;
      font-size: 2rem;
    }
  }

  @media ${device.mobileL} {
    width: 95%;
    & h3 {
      width: 100%;
      font-size: 1.8rem;
      margin-bottom: 1rem;
    }
  }
  @media ${device.mobileS} {
    & h3 {
      width: 100%;
      font-size: 1.4rem;
    }
  }
`;