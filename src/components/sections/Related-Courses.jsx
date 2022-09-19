import React, { useEffect } from "react";
import styled from "styled-components";
import { CourseCard } from "../component";
import Autoplay from "embla-carousel-autoplay";
import { AnimatePresence } from "framer-motion";
import { device } from "../../../public/breakpoints";
import { Carousel } from "@mantine/carousel";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getRelatedCourse } from "../../../pages/api/services";
import { isTypeSystemExtensionNode } from "graphql";

const RelatedCourses = ({ relatedCourses, title }) => {
  const autoplay = React.useRef(Autoplay({ delay: 5000 }));
  return (
    <>
      {relatedCourses.length === 0 ? null : (
        <Section>
          <Container>
            <h4>{title}</h4>
            <Carousel
              className="carouselContainer"
              withIndicators
              height={"auto"}
              slideSize="auto"
              slideGap="md"
              styles={{
                indicator: {
                  backgroundColor: 'lIghtBlue',
                  marginBottom: "-30px",
                  width: 12,
                  height: 4,
                  transition: "width 250ms ease",
                  "&[data-active]": {
                    width: 40,
                  },
                },
              }}
              breakpoints={[
                { maxWidth: "md", slideSize: "50%" },
                { maxWidth: "sm", slideSize: "100%", slideGap: 0 },
              ]}
              loop={true}
              align="start"
              plugins={[autoplay.current]}
              nextControlIcon={<ArrowForwardIcon size={16} />}
              previousControlIcon={<ArrowBackIcon size={16} />}
              controlSize={40}
              withControls
              controlsOffset="md"
            >
              {relatedCourses.map((item, index) => (
                <Carousel.Slide key={index}>
                  <CourseCard
                    key={index}
                    title={item.courseHeading}
                    image={item.featuredImage.url}
                    category={item.categories[0].name}
                    alt={item.featuredImage.fileName}
                    index={index}
                    slug={item.slug}
                    id={item.id}
                    categorySlug={item.categories[0].slug}
                    excerpt={item.excerpt}
                  />
                </Carousel.Slide>
              ))}
              {/* ...other slides */}
            </Carousel>
          </Container>
        </Section>
      )}
    </>
  );
};

export default RelatedCourses;

// ====================== STYLED COMPONENTS ====================
const Section = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  top: 120px;
  height: fit-content;
  width: 100%;
`;
const Container = styled.div`
  width: 80%;
  max-width: 1232px;
  padding: 0px 0 60px 0;
  & h4 {
    margin: 0 0 3rem 0;
    opacity: 0.9;
  }
  & .swiper {
    width: 100%;
    height: 100%;
    overflow-y: visible;
  }
  & .carouselContainer {
    padding-bottom: 20px;
  }
  @media ${device.laptop} {
    width: 85%;
  }
  @media ${device.tablet} {
    width: 90%;
  }
  @media ${device.mobileL} {
    & h4 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
    }
  }
  @media ${device.mobileS} {
    width: 90%;
  }
`;
