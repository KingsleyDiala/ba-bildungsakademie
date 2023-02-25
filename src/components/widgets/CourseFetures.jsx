import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { Divider } from "@mui/material";

const CourseFeatures = ({
  content: { module, ue, duration, qualification, language, assessment, startDate, endDate },
}) => {
  const currentDate = new Date(startDate);
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  return (
    <Container>
      <h6> Kurs-Merkmale </h6>
      {module ? (
        <>
          <Item>
            <p> Module </p> <p>{module}</p>
          </Item>
          <Divider />
        </>
      ) : null}
      {ue ? (
        <>
          <Item>
            <p> UE </p> <p>{ue}</p>
          </Item>
          <Divider />
        </>
      ) : null}

      {startDate ? (
        <>
          <Item>
            <p> Startdatum </p>{" "}
            <p>{new Date(startDate).toLocaleDateString("de-DE", options)}</p>
          </Item>
          <Divider />
        </>
      ) : null}

      {startDate ? (
        <>
          <Item>
            <p> Enddatum </p>{" "}
            <p>{new Date(endDate).toLocaleDateString("de-DE", options)}</p>
          </Item>
          <Divider />
        </>
      ) : null}

      {duration ? (
        <>
          <Item>
            <p> Dauer </p> <p>{duration} Wochen</p>
          </Item>
          <Divider />
        </>
      ) : null}

      {qualification ? (
        <>
          <Item>
            <p> Qualifikationsstufe </p> <p>{qualification}</p>
          </Item>
          <Divider />
        </>
      ) : null}

      {language ? (
        <>
          <Item>
            <p> Sprache </p> <p>{language}</p>
          </Item>
          <Divider />
        </>
      ) : null}
      {assessment ? (
        <Item>
          <p> Einschätzungen </p> <p>{assessment}</p>
        </Item>
      ) : null}
    </Container>
  );
};

export default CourseFeatures;

// ============== STYLED COMPONENTS ================
const Container = styled.div`
  width: 300px;
  height: fit-content;
  display: flex;
  row-gap: 5px;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 5px;
  padding: 20px 0;
  & h6 {
    margin: 5px 0 10px 0;
    padding-left: 20px;
    opacity: 0.8;
  }
  @media ${device.laptopM} {
    width: 100%;
  }
`;
const Item = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  column-gap: 1rem;
  padding: 0 25px;
  & p {
    opacity: 0.7;
  }
`;
