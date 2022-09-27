import Image from "next/image";
import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { Divider } from "@mantine/core";
import Link from "next/link";

const EventCard = ({ event }) => {

  let date = new Date(event.dateAndTime);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  };
  console.log(date.toLocaleDateString('de-DE', options));

  const StyledRating = styled(Rating)({
    "& .MuiRating-iconFilled": {
      color: "#9093a0",
    },
  });

  return (
    <Container>
      <FirstContainer>
        <Image
          layout="fill"
          objectFit="cover"
          alt={event.courses.featuredImage.fileName}
          src={event.courses.featuredImage.url}
          blurDataURL={event.courses.featuredImage.url}
          placeholder="blur"
        />
      </FirstContainer>
      <SecondContainer>
        <Link href={"/kurs/[slug]"} as={`/kurs/${event.courses.slug}`}>
          <a>
            <h5>{event.eventName}</h5>
          </a>
        </Link>

        <div className="date">
          <CalendarMonthIcon />
          <p> {date.toLocaleDateString("de-DE", options)} </p>
        </div>
        <div className="location">
          <LocationOnIcon /> <p>{event.location}</p>
        </div>
      </SecondContainer>
      <Divider className="divider" orientation="vertical" />
      <ThirdContainer>
        <Link href={"/kurs/[slug]"} as={`/kurs/${event.courses.slug}`}>
          <a>
            <h4>{event.courses.courseHeading}</h4>
          </a>
        </Link>
        <p>{event.courses.excerpt}</p>
        <div className="bottomContainer">
          <StyledRating
            size="medium"
            readOnly
            name="customized-color"
            defaultValue={5}
            icon={<StarIcon fontSize="inherit" />}
          />
          <div className="time">
            <AccessTimeIcon />
            <p>{date.toLocaleTimeString("de-DE")}</p>
          </div>
        </div>
      </ThirdContainer>
    </Container>
  );
};

export default EventCard;




// ================= STYLED COMPONENT ===================
const Container = styled.div`
  width: 100%;
  height: fit-content;
  display: flex;
  column-gap: 1rem;
  background-color: ${({ theme }) => theme.color.lightGray};
  align-items: center;
  border-radius: 5px;
  overflow: hidden;
  position: relative;
  box-shadow: 2px 5px 15px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.4s ease;
  & p {
    opacity: 0.8;
  }
  & h4 {
    opacity: 0.9;
  }
  & h5 {
    opacity: 0.9;
  }
  &:hover {
    background-color: rgba(232, 245, 253, 0.3);
    & img {
      transform: scale(1.05);
    }
  }
  & .divider {
    height: 200px;
    display: none;
  }
  @media ${device.tablet} {
    &:hover {
      background-color: ${({ theme }) => theme.color.lightGray};
      & img {
        transform: none;
      }
    }
  }
  @media ${device.laptop} {
    flex-wrap: wrap;
  }
`;
const FirstContainer = styled.div`
  position: relative;
  width: 35%;
  height: 400px;
  border-radius: 5px;
  overflow: hidden;
  & img {
    border-radius: 5px;
    transition: all 0.4s ease;
  }
  @media ${device.laptop} {
    width: 100%;
    height: 400px;
  }
  @media ${device.tablet} {
    height: 450px;
  }
  @media ${device.mobileL} {
    height: 400px;
  }
`;
const SecondContainer = styled.div`
  width: 23%;
  height: fit-content;
  padding: 30px 10px;
  & .date {
    display: flex;
    align-items: center;
    column-gap: 0.5rem;
  }
  & .location {
    display: flex;
    align-items: center;
    column-gap: 0.4rem;
  }
  & h5 {
    margin: 0 0 2rem 0;
    transition: all 0.2s ease;
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
    }
  }
  @media ${device.laptop} {
    width: 40%;
    padding: 0 40px;
  }
  @media ${device.tablet} {
    width: 100%;
    padding: 40px;
  }
  @media ${device.mobileL} {
    padding: 20px;
    & h4 {
      font-size: 1.3rem;
      margin-bottom: 1.5rem;
    }
    & p {
      font-size: 0.95rem;
    }
  }
`;
const ThirdContainer = styled.div`
  border-left: 1px solid rgba(0, 0, 0, 0.2);
  width: 40%;
  height: fit-content;
  padding: 40px 30px;
  position: relative;
  & .bottomContainer {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    column-gap: 4rem;
  }
  & .time {
    display: flex;
    align-items: center;
    column-gap: 0.5rem;
  }
  & h4 {
    margin: 0 0 2rem 0;
    transition: all .2s ease;
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
    }
  }
  @media ${device.laptop} {
    width: 55%;
    padding: 30px 40px;
  }
  @media ${device.tablet} {
    width: 100%;
    border: none;
  }
  @media ${device.mobileL} {
    padding: 20px;
    & h4 {
      font-size: 1.3rem;
      margin-bottom: 1.5rem;
    }
    & p {
      font-size: 0.95rem;
    }
  }
`;
