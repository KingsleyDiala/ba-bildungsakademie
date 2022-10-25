import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { UilAngleDown } from "@iconscout/react-unicons";
import { Accordion, createStyles } from "@mantine/core";

const FAQSection = ({ faqs }) => {
  const useStyles = createStyles((theme) => ({
    root: {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.gray[0],
      borderRadius: theme.radius.sm,
    },

    item: {
      backgroundColor:
        theme.colorScheme === "dark"
          ? theme.colors.dark[6]
          : theme.colors.gray[0],
      border: "1px solid transparent",
      position: "relative",
      zIndex: 0,
      transition: "transform 150ms ease",

      "&[data-active]": {
        transform: "scale(1.03)",
        backgroundColor:
          theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.white,
        boxShadow: theme.shadows.md,
        borderColor:
          theme.colorScheme === "dark"
            ? theme.colors.dark[4]
            : theme.colors.gray[2],
        borderRadius: theme.radius.md,
        zIndex: 1,
      },
    },

    chevron: {
      "&[data-rotate]": {
        transform: "rotate(-90deg)",
      },
    },
  }));

  const { classes } = useStyles();

  return (
    <Section>
      <Container>
        <h4> Einige der am häufigsten gestellten Fragen </h4>
        <Accordion
          sx={{ maxWidth: 1232, paddingLeft: 20, paddingRight: 20 }}
          variant="filled"
          defaultValue="customization"
          classNames={classes}
          className={classes.root}
        >
          {faqs.map((item, index) => (
            <Accordion.Item
              key={index}
              sx={{ borderTop: "1px solid rgba(0, 0, 0, .1)" }}
              value={`${index}`}
            >
              <Accordion.Control>{item.question}</Accordion.Control>
              <Accordion.Panel>{item.answer.text}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
};

export default FAQSection;

// ====================  STYLED COMPONENTS ===================
const Section = styled.section`
  position: relative;
  top: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: fit-content;
`;
const Container = styled.div`
  padding: 100px 0;
  width: 80%;
  height: fit-content;
  max-width: 1232px;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  & h4 {
    margin: 0 0 3rem 0;
    text-align: center;
  }
  & .box {
    border-radius: 10px;
  }
  & .question {
    border-radius: 10px;
    transition: all 0.2s ease;
    background-color: ${({ theme }) => theme.color.accent2};
    &:hover {
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
      & .angleDown {
        color: ${({ theme }) => theme.color.primary};
      }
    }
    &:active {
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
    }
  }
  @media ${device.tablet} {
    width: 90%;
  }
  @media ${device.mobileL} {
    padding-top: 60px;
    width: 98%;
  }
`;
