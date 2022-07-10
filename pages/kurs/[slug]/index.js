import { useRouter } from 'next/router';
import React from 'react'
import { TopHeader, BottomHeader, Newsletter, TopFooter, MiddleFooter, BottomFooter, TopBanner, MobileHeader } from '../../components/sections';
import { gql, GraphQLClient } from 'graphql-request';



const Course = ({ course }) => {
  const router = useRouter();
  console.log(router.query.slug);

  return (
    <>
      <TopHeader />
      <BottomHeader />
      <MobileHeader />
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
      authorization : process.env.GRAPH_CMS_TOKEN,
    },
  })


  const query = gql`
      query {
  courses(locales: de_DE ) {
    id,
    courseHeading,
    slug,
    featuredImage(locales: en) {
      fileName,
      url
    }
    categories {
      name,
    }
  }
}
  `

  const data = await graphQLClient.request(query);
  
  return data;
}


export const getStaticProps = async () => {
  const course = (await getCourseDetails()) || [];

  return {
    props: course
  }
}
