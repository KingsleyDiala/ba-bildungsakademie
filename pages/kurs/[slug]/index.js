import React from "react";
import {
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  TopBanner,
  MobileHeader,
  CourseContentSection,
  RelatedCourses,
  Header2,
} from "../../../src/components/sections/index";
import { gql, GraphQLClient } from "graphql-request";
import { getCourses } from "../../api/services/index";

import {
  Tooltip,
  ScrollToTopButton,
} from "../../../src/components/component/index";
import Meta from "../../../src/components/seo-Meta/seo-meta";

const Course = ({ courseDetails, courses }) => {
  const course = courseDetails.courses[0];
  const coursesArray = courses.courses;

  const relatedCourses = coursesArray.filter((item) => {
    return (
      item.categories[0].name[0] === course.categories[0].name[0] &&
      item.id !== course.id
    );
  });
  return (
    <>
      <Meta
        keywords={`'kurs' 'course'`}
        title={`${course.courseHeading} | BA Bildungsakademie`}
        description={`${course.excerpt}`}
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <MobileHeader />
      <TopBanner
        alt={course.featuredImage.fileName}
        image={course.featuredImage.url}
        text={course.courseHeading}
      />
      <CourseContentSection
        content={course ? course : null}
        alt={
          course.featuredImage.fileName ? course.featuredImage.fileName : null
        }
        image={course.featuredImage.url ? course.featuredImage.url : null}
        categories={course.categories}
      />
      <RelatedCourses
        title={"Ähnliche Titel"}
        relatedCourses={relatedCourses ? relatedCourses : null}
      />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Course;

// FUNCTION TO FETCH COURSE DETAILS

const getCourseDetails = async (slug) => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: {
      authorization: process.env.GRAPH_CMS_TOKEN,
    },
  });

  const query = gql`
    query ($slug: String!) {
      courses(locales: de_DE, where: { slug: $slug }) {
        courseHeading
        content {
          raw
        }
        categories {
          name
          slug
        }
        id
        featuredImage(locales: en) {
          fileName
          url
        }
        excerpt
        module
        ue
        duration
        language
        assessment
        qualification
      }
    }
  `;

  const variables = { slug };

  const data = await graphQLClient.request(query, variables);

  return data;
};

// // Implementing getServerSideProps
// export const getServerSideProps = async (pageContext) => {
//   const slug = pageContext.query.kurs;
//   const courses = (await getCourseDetails(slug)) || [];

//   return {
//     props: courses,
//   };
// };

export const getServerSideProps = async ({ params }) => {
  const slug = params.slug;
  const course = (await getCourseDetails(slug)) || [];
  const courses = (await getCourses()) || [];

  return {
    props: { courseDetails: course, courses: courses },
    revalidate: 1,
  };
};

export const getStaticPaths = async () => {
  const courses = (await getCourses()) || [];
  const slugs = courses.courses.map((course) => course.slug);
  const paths = slugs.map((slug) => ({ params: { slug: slug } }));

  return {
    paths,
    fallback: false,
  };
};

// FUNCTION TO FETCH RELATED COURSES
