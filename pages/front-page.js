import React from "react";
import styled from "styled-components";
import Button from "@mui/material/Button";
import { device } from "../public/breakpoints";
import Image from "next/image";
import logo from "../public/assets/logo.png";
import Link from "next/link";
import { NestedHero, Header, Websites, Footer } from "../src/components/sections";

// =================== STYLED COMPONENT ===================



// ==================  FUNCTION COMPONENT =================

const FrontPage = () => {
  return (
    <>
      <Header />
      <NestedHero />
      <Websites />
      <Footer />
    </>
  );
};

export default FrontPage;
