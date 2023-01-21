import React, { useEffect } from "react";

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
  Header2,
} from "../../../src/components/sections/index";
import { getCategory, getCategories } from "../../api/services/index";
import {
  Tooltip,
  ScrollToTopButton,
} from "../../../src/components/component/index";
import Meta from "../../../src/components/seo-Meta/seo-meta";

const Kategorie = ({ categories }) => {
  const category = categories[0];
  const courses = categories[0].courses;

  return (
    <>
      <Meta
        keywords={` ${category.name} 'kategorie' 'category' 'categories' 'kategorien'`}
        title={`${category.name} | BA Bildungsakademie`}
        description={`${category.name}`}
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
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
    </>
  );
};

export default Kategorie;

export async function getStaticProps({ params }) {
  const slug = params.kategorie;
  const categories = (await getCategory(slug)) || [];

  return {
    props: categories,
    revalidate: 1,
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
