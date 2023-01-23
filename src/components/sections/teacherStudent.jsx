import React, { useState } from "react";
import styled from "styled-components";
import Image from "next/image";
import BtnDarkOutline from "./Btn_Dark_Out";
import BtnContained from "./Btn_Contained";
import Link from "next/link";
import { ContactModal } from "../component";


const TeacherStudent = () => {
  const style = {
    padding: "20px 10px",
    backgroundColor: "#00062D",
    border: "2px solid #00062D",
    borderRadius: "3rem",
    fontSize: "1rem",
    transition: "all .4s ease",
    minWidth: "250px",
    color: "white",
  };
  return (
    <Section>
      <Container>
        <h5>Lehrer & Schüler</h5>
        <h3>Wonach suchen Sie?</h3>
        <Wrapper>
          <Box>
            <ImageContainer className="img">
              <Image
                layout="fill"
                blurDataURL="/assets/icons/teacher.png"
                placeholder="blur"
                src={"/assets/icons/teacher.png"}
              />
            </ImageContainer>
            <h4>Möchten Sie hier unterrichten?</h4>
            <p>
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed di
              nonumy eirmod tempor invidunt ut labore et dolore magn aliq erat.
            </p>
            <Link href={"/kontakt"}>
              <TeacherButton>Kontaktaufnahme</TeacherButton>
            </Link>
          </Box>
          <Box>
            <ImageContainer className="img">
              <Image
                layout="fill"
                blurDataURL="/assets/icons/teacher.png"
                placeholder="blur"
                src={"/assets/icons/student.png"}
              />
            </ImageContainer>
            <h4>Möchten Sie hier lernen?</h4>
            <p>
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed di
              nonumy eirmod tempor invidunt ut labore et dolore magn aliq erat.
            </p>
            <ContactModal style={style}>Kontaktaufnahme</ContactModal>
          </Box>
        </Wrapper>
      </Container>
    </Section>
  );
};

export default TeacherStudent;

const Section = styled.section`
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Container = styled.div`
  width: 80%;
  height: fit-content;
  max-width: 1232px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  padding: 150px 0 100px 0;
  & h4 {
    margin: 0;
    color: ${({ theme }) => theme.color.secondary};
  }
  & h5 {
    margin: 0;
    text-decoration: underline;
    text-align: center;
    font-weight: 900;
    opacity: 0.8;
    color: ${({ theme }) => theme.color.secondary2};
  }
  & h3 {
    margin: 0;
    text-align: center;
    margin-bottom: 3rem;
  }
  & p {
    margin-bottom: 2rem;
    opacity: 0.8;
  }
  @media screen and (max-width: 1129px) {
    p {
      margin-bottom: 1rem;
    }
    h4 {
      font-size: 1.6rem;
    }
  }
  @media screen and (max-width: 800px) {
    padding: 50px 0 100px 0;
  }
  @media screen and (max-width: 500px) {
    width: 90%;
    h3 {
      font-size: 1.8rem;
    }
    h4 {
      font-size: 1.5rem;
    }
    h5 {
      font-size: 1.3rem;
    }
  }
`;
const Wrapper = styled.div`
  display: flex;
  width: 100%;
  height: fit-content;
  column-gap: 2rem;
  justify-content: space-between;
  align-items: center;
  @media screen and (max-width: 838px) {
    column-gap: 2rem;
  }
  @media screen and (max-width: 721px) {
    flex-wrap: wrap;
    row-gap: 2rem;
  }
`;
const Box = styled.div`
  padding: 50px;
  width: 48%;
  display: flex;
  height: 500px;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  row-gap: 1rem;
  background-color: ${({ theme }) => theme.color.lightGray};
  border-radius: 20px;
  transition: all 0.5s ease;
  @media screen and (max-width: 1129px) {
    width: 500px;
    padding: 40px;
    height: fit-content;
  }
  @media screen and (max-width: 838px) {
    width: 49%;
  }
  @media screen and (max-width: 721px) {
    width: 100%;
  }
  @media screen and (max-width: 500px) {
    padding: 50px 20px;
  }
`;
const ImageContainer = styled.div`
  width: 130px;
  height: 130px;
  position: relative;
  transition: all 0.4s ease;
  margin-bottom: 1rem;
`;
const StudentButton = styled.button`
  padding: 20px 80px;
  background-color: ${({ theme }) => theme.color.secondary};
  border-radius: 3rem;
  border: 2px solid ${({ theme }) => theme.color.secondary};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.4s ease;
  color: ${({ theme }) => theme.color.primary};
  &:hover {
    border: 2px solid ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.secondary};
    background-color: transparent;
  }
`;
const TeacherButton = styled.button`
  padding: 20px 70px;
  background-color: transparent;
  border: 2px solid ${({ theme }) => theme.color.secondary};
  border-radius: 3rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.4s ease;
  &:hover {
    background-color: ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.primary};
  }
`;
