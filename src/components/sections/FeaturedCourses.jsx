import React, { useRef } from 'react'
import { device } from '../../../public/breakpoints';
import styled from 'styled-components';
import FeaturedCard from '../component/Featured_Card';
import Autoplay from "embla-carousel-autoplay";
import { Carousel } from "@mantine/carousel";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const FeaturedCourses = ({ courses }) => {
  const autoplay = useRef(Autoplay({ delay: 3000 }));
  
  return (
    <Section>
      <h3> Unsere Trendkurse</h3>
      <Container>
        <Carousel
          style={{ padding: 20, paddingBottom: 40 }}
          withIndicators
          height={"auto"}
          slideSize="33.333333%"
          controlSize={45}
          slideGap="md"
          controlsOffset={30}
          plugins={[autoplay.current]}
          onMouseEnter={autoplay.current.stop}
          onMouseLeave={autoplay.current.reset}
          breakpoints={[
            { maxWidth: "md", slideSize: "50%" },
            { maxWidth: 768, slideSize: "40%", slideGap: 'sm' },
            { maxWidth: "sm", slideSize: "100%", slideGap: "md" },
          ]}
          loop
          align="start"
          nextControlIcon={<ArrowForwardIcon size={16} />}
          previousControlIcon={<ArrowBackIcon size={16} />}
        >
          {courses.map((item, index) => (
            <Carousel.Slide key={index}>
              <FeaturedCard course={item} />
            </Carousel.Slide>
          ))}
        </Carousel>
      </Container>
    </Section>
  );
}

export default FeaturedCourses;





// ======================== STYLED COMPONENTS =================
const Section = styled.section`
  padding-top: 50px;
  width: 100%;
  height: fit-content;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  background-color: "fff";
  & h3 {
    margin: 0;
    margin-top: 100px;
    margin-bottom: 20px;
    opacity: 0.9;
  }
  @media ${device.tablet} {
    top: 0;
    & h3 {
      margin-top: 100px;
    }
  }
  @media ${device.mobileL} {
    & h3 {
      margin-top: 50px;
      font-size: 1.9rem;
    }
  }
`;
const Container = styled.div`
  max-width: 1232px;
  height: fit-content;
  width: 80%;
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 2rem;
  transition: all .4s ease;
  @media ${device.laptop} {
    width: 90%;
  }
  @media ${device.mobileL} {
    width: 95%;
  }
`;