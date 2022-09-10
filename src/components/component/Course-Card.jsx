import React from "react";
import styled from "styled-components";
import { styled as styledMaterial } from "@mui/material/styles";
import Image from "next/image";
import Link from "next/link";
import { device } from "../../../public/breakpoints";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";

const CourseCard = ({
  index,
  category,
  title,
  image,
  alt,
  slug,
  id,
  categorySlug,
  excerpt,
}) => {

  const StyledRating = styled(Rating)({
    "& .MuiRating-iconFilled": {
      color: "#9093a0",
    },
  });

  return (
    <Item className="CourseCardContainer" key={index}>
      <Link href={"/kurs/[slug]"} as={`/kurs/${slug}`}>
        <ImageContainer className="item ImageContainer">
          <div className="overlay"></div>
          <Image
            priority="true"
            className="img"
            alt={alt}
            placeholder="blur"
            blurDataURL={image}
            src={image}
            layout={"fill"}
            objectFit={"cover"}
          />
        </ImageContainer>
      </Link>
      <TextContainer className="CourseCardTextContainer">
        <Link href={"/kategorie/[kategorie]"} as={`/kategorie/${categorySlug}`}>
          <p>{category}</p>
        </Link>
        <Link href={"/kurs/[slug]"} as={`/kurs/${slug}`}>
          <a>
            <h6>{title}</h6>
          </a>
        </Link>
        <StyledRating
          size="small"
          readOnly
          name="customized-color"
          defaultValue={5}
          icon={<StarIcon fontSize="inherit" />}
        />
      </TextContainer>
    </Item>
  );
};

export default CourseCard;

// ==================== STYLED COMPONENTS ====================
const Item = styled.div`
  height: 320px;
  width: 270px;
  border-radius: 0.6rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
  transition: all 0.5s ease-in-out;
  background-color: rgba(242, 244, 247, 0.4);
  &:hover {
    box-shadow: 5px 9px 10px 2px rgba(0, 0, 0, 0.1);
    transition: all 0.4s ease;
  }
  @media ${device.mobileL} {
    min-width: 380px;
    height: 330px;
    &:hover {
      box-shadow: none;
    }
  }
  @media ${device.mobileL} {
    min-width: 95%;
  }
  @media ${device.mobileM} {
    min-width: 320px;
  }
  @media ${device.mobileS} {
    min-width: 100%;
  }
`;
const ImageContainer = styled.div`
  width: 100% !important;
  height: 230px !important;
  background-color: antiquewhite;
  overflow: hidden;
  position: relative;
  transition: all 0.4s ease-in-out;
  position: relative;
  cursor: pointer;
  &::after {
    content: "";
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-image: radial-gradient(
      circle,
      #0b3574,
      #004581,
      #00558c,
      #006596,
      #18759e
    );
    opacity: 0.2;
  }
  &:active {
    & .item {
      transform: scale(0.9);
    }
  }
  & img {
    transition: all 0.4s ease;
  }
  &:hover {
    transition: all 0.4s ease-in-out;
    & .overlay {
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.6);
      position: absolute;
      transition: all 0.4s ease-in-out;
      top: 0;
      left: 0;
      z-index: 1;
      &::after {
        transition: all 0.4s ease;
        content: "Kursvorschau";
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        color: ${({ theme }) => theme.color.accent1};
        z-index: 1;
        font-size: 1rem;
      }
    }
    & .img {
      transform: scale(1.1);
      transition: all 0.5s ease-in-out;
    }
  }
  @media ${device.mobileL} {
    height: 260px !important;
  }
`;
const TextContainer = styled.div`
  width: 100% !important;
  height: 50% !important;
  padding: 20px 20px 20px 20px !important;
  text-align: left;
  & h6 {
    margin-top: 0.3rem;
    margin-bottom: 0.5rem;
    font-weight: 500;
    font-size: 1.1rem;
    opacity: 0.9;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    color: ${({ theme }) => theme.color.secondary2};
    &:active {
      transform: scale(0.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
    }
  }
  & p {
    font-size: 0.9rem;
    font-weight: 400;
    opacity: 0.6;
    color: ${({ theme }) => theme.color.secondary};
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    &:active {
      transform: scale(0.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2};
    }
  }
  & .css-1rw32go-MuiRating-root {
    color: ${({ theme }) => theme.color.secondary};
  }
  @media ${device.mobileL} {
    height: auto !important;
  }
`;
