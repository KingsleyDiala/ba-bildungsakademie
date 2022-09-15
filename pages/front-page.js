import React from "react";
import styled from "styled-components";
import Button from "@mui/material/Button";
import { device } from "../public/breakpoints";
import Image from "next/image";
import logo from "../public/assets/logo.png";
import Link from "next/link";
import { NestedHero, Header, Websites, Footer } from "../src/components/sections";
import Meta from "../src/components/seo-Meta/seo-meta";

// =================== STYLED COMPONENT ===================



// ==================  FUNCTION COMPONENT =================

const FrontPage = () => {
  return (
    <>
      <Meta
        keywords={"'portal' 'front page' "}
        title={"Bildungsakademie | BA Bildungsakademie"}
        description="Willkommen bei der BA Bildungsakademie GmbH"
      />
      <Header />
      <Websites />
      <Footer />
    </>
  );
};

export default FrontPage;
