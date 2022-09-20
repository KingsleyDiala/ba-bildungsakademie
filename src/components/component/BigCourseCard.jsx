import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import Image from "next/image";
import { style } from "@mui/system";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from "next/link";
import CategoryIcon from "@mui/icons-material/Category";

const BigCourseCard = ({ index, course }) => {
  const StyledRating = styled(Rating)({
    "& .MuiRating-iconFilled": {
      color: "#9093a0",
    },
  });

  return (
    <Item key={index}>
      <Link href={"/kurs/[slug]"} as={`/kurs/${course.slug}`}>
        <ImageContainer>
          <Image
            style={{ position: "relative" }}
            layout="fill"
            objectFit="cover"
            blurDataURL={course.featuredImage.url}
            placeholder="blur"
            alt={course.featuredImage.fileName}
            src={course.featuredImage.url}
          />
          <div className="overlay"></div>
        </ImageContainer>
      </Link>
      <TextContainer>
        <Link
          href={"/kategorie/[kategorie]"}
          as={`/kategorie/${course.categories[0].slug}`}
        >
          <p
            className="category"
            style={{
              width: "100px",
              cursor: "pointer",
              display: "flex",
              columnGap: "4px",
              alignItems: "flexEnd",
            }}
          >
            {<CategoryIcon />} {course.categories[0].name}
          </p>
        </Link>
        <h6>{course.courseDate ? course.courseDate : "Sofort"}</h6>
        <StyledRating
          size="medium"
          readOnly
          name="customized-color"
          defaultValue={5}
          icon={<StarIcon fontSize="inherit" />}
        />
        <Link href={"/kurs/[slug]"} as={`/kurs/${course.slug}`}>
          <a>
            <h4>{course.courseHeading}</h4>
          </a>
        </Link>
        <p>{course.excerpt.slice(0, 100)}...</p>
      </TextContainer>
      <Button>
        <Link href={"/kurs/[slug]"} as={`/kurs/${course.slug}`}>
          <a>
            <ArrowForwardIcon />
          </a>
        </Link>
      </Button>
    </Item>
  );
};

export default BigCourseCard;

// ========================= STYLED COMPONENTS ======================
const Item = styled.div`
  position: relative;
  width: 450px;
  height: 650px;
  background-color: ${({ theme }) => theme.color.lightGray};
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.5s ease;
  &:hover {
    box-shadow: 5px 4px 10px 4px rgba(0, 0, 0, 0.1);
    border-bottom: 5px solid ${({ theme }) => theme.color.secondary2};
    background-color: rgba(232, 245, 253, 0.5);
  }
  @media ${device.tablet} {
    box-shadow: 5px 4px 10px 4px rgba(0, 0, 0, 0.1);
    border-bottom: 5px solid ${({ theme }) => theme.color.secondary2};
    background-color: ${({ theme }) => theme.color.lightGray};
  }
`;

const ImageContainer = styled.div`
  cursor: pointer;
  top: -5%;
  width: 90%;
  position: relative;
  height: 45%;
  border-radius: 10px;
  overflow: hidden;
  transition: all .5s ease;
  & .overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background-color: ${({ theme }) => theme.color.secondary2};
    opacity: .1;
  }
  & img {
    transition: all 1s ease;
  }
  &:hover {
    & img {
      transform: scale(1.1);
    }
  }
  @media ${device.tablet} {
    &:hover {
      & img {
        transform: none;
      }
    }
  }
`;
const TextContainer = styled.div`
  height: 60%;
  width: 100%;
  padding: 0 30px;
  & h4 {
    margin: 0;
    transition: all 0.3s ease;
  }
  & h4:hover {
    color: ${({ theme }) => theme.color.secondary2};
  }
  & h6 {
    margin-top: 1rem;
  }
  & p {
    opacity: 0.8;
  }
  & .category {
    transition: all .3s ease;
    opacity: 1;
    color: ${({ theme }) => theme.color.secondary2};
    &:hover {
      color: ${({ theme }) => theme.color.secondary};
    }
  }
  & a {
    cursor: pointer;
  }
`;
const Button = styled.button`
  width: 60px;
  height: 67px;
  cursor: pointer;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  bottom: -30px;
  border-radius: 50%;
  border: none;
  transition: all 0.4s ease;
  color: ${({ theme }) => theme.color.primary};
  background-color: ${({ theme }) => theme.color.secondary2};
  border: 2px solid ${({ theme }) => theme.color.secondary2};
  &:hover {
    color: ${({ theme }) => theme.color.secondary2};
    background-color: ${({ theme }) => theme.color.primary};
  }
  &:active {
    transform: scale(0.8);
  }
  @media ${device.tablet} {
    :hover {
      color: ${({ theme }) => theme.color.primary};
      background-color: ${({ theme }) => theme.color.secondary2};
    }
    &:active {
      transform: none;
    }
  }
`;
