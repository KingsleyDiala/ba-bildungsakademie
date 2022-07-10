
import { gql, GraphQLClient } from 'graphql-request';


export const getCourses = async () => {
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




export const getTestimonials = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization : process.env.GRAPH_CMS_TOKEN }
  })

  const query = gql`
        query {
  testimonies (locales: de_DE) {
    name,
    id,
    rating,
    courseName {
      id,
      courseHeading
    },
    photo (locales: en) {
      url
    },
    content {
      raw
    }
  }
}
    `
  
  const data = await graphQLClient.request(query);

  return data;




}
export const getFaqs = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization : process.env.GRAPH_CMS_TOKEN }
  })

  const query = gql`
        query {
  faqs (locales: de_DE) {
    question,
    answer {
      text
    }
  }
}
    `
  
  const data = await graphQLClient.request(query);

  return data;
}