import React, { useEffect, useState } from "react";
import styled, { ThemeConsumer } from "styled-components";
import CourseCard from "../component/Course-Card";
import ReactPaginate from "react-paginate";
import { ArrowLeft, ArrowRight, CategorySelect } from "../component";
import { device } from "../../../public/breakpoints";
import { BigCourseCard } from '../component/index'

const CourseCatalogue = ({ courses, itemsPerPage = 12 }) => {
  // Store all course 
  const [coursesToShow, setCoursesToShow] = useState(courses);

  // We start with an empty list of items.
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);


  useEffect(() => {
    // Fetch items from another resources.
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(coursesToShow.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(coursesToShow.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, coursesToShow]);


  // Set current items to courses object array when courses changes
  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(courses.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(courses.length / itemsPerPage));
  }, [courses, itemOffset, itemsPerPage]);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % coursesToShow.length;
    setItemOffset(newOffset);
  };


  // Example items, to simulate fetching from another resources.

  function Items({ currentItems }) {
    return (
      <>
        {currentItems &&
          currentItems.map((item, index) => (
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
          ))}
      </>
    );
  }

  return (
    <Section>
      <Container>
        <TopContainer>
          <p> {coursesToShow.length} Kurse gefunden </p>
          <FilterContainer>
            <CategorySelect
              courses={courses}
              setCoursesToShow={setCoursesToShow}
            />
          </FilterContainer>
        </TopContainer>
        <MiddleContainer>
          {/*  Render the Paginated items function component */}
          <Items currentItems={currentItems} />
        </MiddleContainer>
        <BottomContainer>
          <ReactPaginate
            className="paginate"
            activeLinkClassName="active"
            breakLabel="..."
            nextLabel={<ArrowRight />}
            onPageChange={handlePageClick}
            pageRangeDisplayed={5}
            pageCount={pageCount}
            previousLabel={<ArrowLeft />}
            renderOnZeroPageCount={null}
          />
        </BottomContainer>
      </Container>
    </Section>
  );
};

export default CourseCatalogue;

// =================== STYLED COMPONENTS =====================
const Section = styled.section`
  position: relative;
  top: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const Container = styled.div`
  width: 1178px;
  height: fit-content;
  padding: 100px 0;
  display: flex;
  flex-direction: column;
  row-gap: 3rem;
  @media (max-width: 1257px) {
    width: 875px;
  }
  @media (max-width: 905px) {
    width: 575px;
  }
  @media (max-width: 590px) {
    width: 450px;
    padding-top: 40px;
  }
  @media (max-width: 590px) {
    width: 90%;
  }
`;
const TopContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
const FilterContainer = styled.div``;
const MiddleContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: start;
  align-items: center;
  gap: 2rem;
  @media (max-width: 590px) {
    justify-content: center;
  }
`;
const BottomContainer = styled.div`
  margin-top: 3rem;
  & .paginate {
    display: flex;
    column-gap: 1.5rem;
    text-decoration: none;
    list-style: none;
    transition: all 0.4s ease;
    align-items: center;
    & .active {
      padding: 4px 8px;
      border-radius: 5px;
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
      text-align: center;
    }
    & * {
      cursor: pointer;
      &:active {
        transform: scale(0.8);
      }
    }
  }
  @media ${device.tablet} {
    & .paginate {
      justify-content: center;
    }
  }
`;
