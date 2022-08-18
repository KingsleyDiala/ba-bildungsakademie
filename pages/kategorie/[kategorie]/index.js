import React from "react";
import { AnimatedOnScroll } from "react-animated-css-onscroll";
import {
  TopHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  CourseCatalogue,
  BottomFooter,
  MobileHeader,
} from "../../../src/components/sections/index";
import { getCategory, getCategories } from "../../api/services/index";
import {
  Tooltip,
  ScrollToTopButton,
} from "../../../src/components/component/index";

const Kategorie = ({ categories }) => {
  const category = categories[0];
  const courses = categories[0].courses;
  return (
    <>
      <AnimatedOnScroll
        animationIn="fadeIn"
        animationInDuration="1000"
        animationInDelay="100"
      >
        <Tooltip />
        <ScrollToTopButton />
        <TopHeader />
        <BottomHeader />
        <MobileHeader />
        <TopBanner
          image={category.featuredImage.url}
          text={category.name}
          alt={category.featuredImage.fileName}
        />
        <CourseCatalogue courses={courses} />
        <Newsletter />
        <TopFooter />
        <MiddleFooter />
        <BottomFooter />
      </AnimatedOnScroll>
    </>
  );
};

export default Kategorie;

export async function getStaticProps({ params }) {
  const slug = params.kategorie;
  const categories = (await getCategory(slug)) || [];

  return {
    props: categories,
  };
}

export const getStaticPaths = async () => {
  const categories = (await getCategories()) || [];
  const slugs = categories.categories.map((category) => category.slug);
  const paths = slugs.map((slug) => ({ params: { kategorie: slug } }));

  return {
    paths,
    fallback: false,
  };
};
