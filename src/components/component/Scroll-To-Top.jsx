import React from "react";
import ScrollToTop from "react-scroll-up";
import styled from "styled-components";
import { UilAngleUp } from "@iconscout/react-unicons";
import { useWindowScroll } from "@mantine/hooks";
import { Affix, Button, Text, Transition } from "@mantine/core";

const style = {
  position: "fixed",
  bottom: 30,
  right: 46,
  cursor: "pointer",
  transitionDuration: "0.2s",
  transitionTimingFunction: "linear",
  transitionDelay: "0s",
  width: "55px",
  height: "55px",
  backgroundColor: "#e8f5fd",
  borderRadius: "50%",
  boxShadow: "1px 2px 10px 2px rgba(0, 0, 0, .2)",
  zIndex: "10",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const ScrollToTopButton = () => {
  const [scroll, scrollTo] = useWindowScroll();
  return (
    <Container onClick={() => scrollTo({ y: 0 })}>
        <Transition transition="slide-up" mounted={scroll.y > 0}>
        {(transitionStyles) => (
          <Affix style={style}> <UilAngleUp /> </Affix>
        )}
        </Transition>
    </Container>
  );
};

export default ScrollToTopButton;

// ============ STYLED COMPONENTS ===============
const Container = styled.div`
`;
