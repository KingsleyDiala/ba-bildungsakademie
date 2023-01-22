import { gql, GraphQLClient } from "graphql-request";

// ============ FETCHING COURSES ==============
export const getCourses = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: {
      authorization: process.env.GRAPH_CMS_TOKEN,
    },
  });

  const query = gql`
    query {
      courses(locales: de_DE, last: 1000, orderBy: createdAt_DESC) {
        id
        courseHeading
        slug
        featuredImage(locales: en) {
          fileName
          url
        }
        categories {
          name
          slug
        }
        excerpt
        courseDate
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};
// ============ FETCHING FEATURED COURSES ==============
export const getFeaturedCourses = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: {
      authorization: process.env.GRAPH_CMS_TOKEN,
    },
  });

  const query = gql`
    query {
      courses(
        locales: de_DE
        where: { featured: true }
        orderBy: createdAt_DESC
        first: 1000
      ) {
        courseHeading
        slug
        excerpt
        categories {
          id
          name
        }
        featuredImage(locales: en) {
          url
          fileName
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};

// ============ FETCHING TESTIMONIALS ==============
export const getTestimonials = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query {
      testimonies(locales: de_DE, first: 1000) {
        name
        id
        rating
        courseName {
          id
          courseHeading
        }
        photo(locales: en) {
          url
        }
        content {
          raw
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};

// ============ FETCHING FAQS ==============
export const getFaqs = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query {
      faqs(locales: de_DE, first: 1000) {
        question
        answer {
          text
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};

// ============ FETCHING PAGES ==============
export const getPages = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query {
      pages(locales: de_DE, first: 1000) {
        name
        slug
        content {
          raw
        }
        featuredImage(locales: en) {
          fileName
          url
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};

// ============ FETCHING A SINGLE PAGE ==============
export const getPage = async (slug) => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query ($slug: String!) {
      pages(locales: de_DE, where: { slug: $slug }) {
        name
        slug
        content {
          raw
        }
        featuredImage(locales: en) {
          fileName
          url
        }
      }
    }
  `;
  const variables = { slug };
  const data = await graphQLClient.request(query, variables);

  return data;
};

// ============ FETCHING SINGLE CATEGORY ==============
export const getCategory = async (slug) => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query ($slug: String!) {
      categories(locales: de_DE, where: { slug: $slug }, first: 1000) {
        name
        slug
        featuredImage(locales: en) {
          fileName
          url
        }
        courses(last: 1000, orderBy: publishedAt_DESC) {
          courseHeading
          slug
          excerpt
          categories {
            name
            slug
          }
          featuredImage(locales: en) {
            fileName
            url
          }
        }
      }
    }
  `;

  const variables = { slug };

  const data = await graphQLClient.request(query, variables);

  return data;
};

// ============ FETCHING ALL CATEGORY ==============
export const getCategories = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query {
      categories(last: 1000, locales: de_DE) {
        name
        slug
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};

// FETCH RELATED COURSES
export const getRelatedCourse = async (slug) => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: {
      authorization: process.env.GRAPH_CMS_TOKEN,
    },
  });

  const query = gql`
    query ($slug: String!) {
      categories(locales: de_DE, where: { slug: $slug }, first: 1000) {
        name
        slug
        featuredImage(locales: en) {
          fileName
          url
        }
        courses {
          courseHeading
          slug
          excerpt
          categories {
            name
          }
          featuredImage(locales: en) {
            fileName
            url
          }
        }
      }
    }
  `;

  const variables = { slug };

  const data = await graphQLClient.request(query, variables);

  return data;
};

// ============ FETCHING ALL Events ==============
export const getEvents = async () => {
  const endpoint = process.env.ENDPOINT;
  const graphQLClient = new GraphQLClient(endpoint, {
    Header: { authorization: process.env.GRAPH_CMS_TOKEN },
  });

  const query = gql`
    query {
      events(first: 1000, orderBy: dateAndTime_ASC) {
        id
        eventName
        dateAndTime
        location
        courses(locales: de_DE) {
          ... on Course {
            id
            courseHeading
            excerpt
            slug
            featuredImage(locales: en) {
              url
              fileName
            }
            categories {
              name
              slug
              id
            }
          }
        }
      }
    }
  `;

  const data = await graphQLClient.request(query);

  return data;
};
