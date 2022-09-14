import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";

const Footer = () => {
  let year = new Date().getFullYear();
  return (
    <Section>
      <p>
        {" "}
        Copyright BA Bildungsakademie GmbH © {year}. Alle Rechte vorbehalten{" "}
      </p>
    </Section>
  );
};

export default Footer;

// ======================= STYLED COMPONENTS =======================
const Section = styled.section`
  overflow: hidden;
  position: relative;
  top: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.color.bottomFooter};
  color: ${({ theme }) => theme.color.primary};
  padding: 20px 20px;
  & p {
    opacity: 0.7;
  }
  @media ${device.tablet} {
    top: 98px;
  }
`;
