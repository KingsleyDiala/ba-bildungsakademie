import Image from "next/image";
import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import Link from "next/link";

const FeaturedCard = ({ course }) => {
  return (
    <Container>
      <Image
        placeholder="blur"
        alt={course.featuredImage.fileName}
        blurDataURL={course.featuredImage.url}
        src={course.featuredImage.url}
        layout="fill"
        objectFit="cover"
      />
      <div className="overlay"></div>
      <TextContainer>
        <p> {course.categories[0].name} </p>
        <h4> {course.courseHeading} </h4>
      </TextContainer>
      <ButtonContainer>
        <Link href={"/kurs/[slug]"} as={`/kurs/${course.slug}`}>
          Mehr lessen
        </Link>
      </ButtonContainer>
    </Container>
  );
};

export default FeaturedCard;

// ======================== STYLED COMPONENTS ======================
const Container = styled.div`
  width: 350px;
  height: 430px;
  border-radius: 10px;
  padding: 40px 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
  box-shadow: 5px 5px 15px 5px rgba(0, 0, 0, 0.1);
  & img {
    position: absolute;
    top: 0;
    left: 0;
    transition: all 0.4s ease;
  }
  & .overlay {
    background-color: ${({ theme }) => theme.color.secondary};
    z-index: 1;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0.4;
  }
  &:hover {
    & img {
      transform: scale(1.05);
    }
  }
  @media screen and (max-width: 768px) {
    width: 95%;
  }
  @media screen and (max-width: 500px) {
    width: 100%;
  }
`;
const TextContainer = styled.div`
  color: ${({ theme }) => theme.color.primary};
  z-index: 2;
  & h4 {
    margin: 0;
    opacity: 0.9;
  }
  & p {
    margin: 0;
    color: ${({ theme }) => theme.color.accent1};
  }
`;
const ButtonContainer = styled.div`
  z-index: 2;
  & a {
    padding: 17px 50px;
    color: ${({ theme }) => theme.color.primary};
    border: 2px solid ${({ theme }) => theme.color.primary};
    border-radius: 10px;
    transition: all .3s ease;
  }
  & a:hover {
    background-color: ${({ theme }) => theme.color.primary};
    color: ${({ theme }) => theme.color.secondary};
  }
`;
