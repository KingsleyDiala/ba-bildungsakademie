import { useRouter } from 'next/router';
import React from 'react'
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, TopBanner, MobileHeader, CourseContentSection } from '../../components/sections';
import { gql, GraphQLClient } from 'graphql-request';
import { GolfCourseSharp } from '@mui/icons-material';
import { getCourses } from '../../services';
import { RichText } from '@graphcms/rich-text-react-renderer';



const Course = ({ courses }) => {
  const course = courses[0]
  return (
    <>
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
      <TopBanner alt={course.featuredImage.fileName} image={course.featuredImage.url} text={course.courseHeading} />
      <CourseContentSection
        content={course}
        alt={course.featuredImage.fileName}
        image={course.featuredImage.url}
        categories={course.categories}
      />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  )
}

export default Course;




const getCourseDetails = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: {
      authorization: process.env.GRAPH_CMS_TOKEN,
    },
  });

  const query = gql`
    query {
      courses(locales: de_DE, where: { slug: "deutsch-in-der-pflege" }) {
        courseHeading
        content {
          raw,
        }
        categories {
          name
        }
        id
        featuredImage(locales: en) {
          fileName
          url
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
}


export const getStaticProps = async () => {
  const courses = (await getCourseDetails()) || [];

  return {
    props: courses
  }
}

export const getStaticPaths = async () => {
  const courses = (await getCourses()) || [];
  const slugs = courses.courses.map(course => course.slug)
  const paths = slugs.map(slug => ({ params: { kurs: slug } }))
  
  return {
    paths,
    fallback: false,
  }
}