import { height, padding, width } from "@mui/system";
import React from "react";
import CookieConsent from "react-cookie-consent";
import styled from "styled-components";

const Cookies = () => {
  return (
    <Container>
      <CookieConsent
        flipButtons
        buttonClasses="btn"
        containerClasses="bannerContainer"
        location="bottom"
        buttonText="Einverstanden"
        cookieName="ConsentToCookies"
        style={{
          background: "#00062D",
          padding: "10px 30px",
        }}
        buttonStyle={{
          backgroundColor: "#fff",
          color: "#000",
          fontSize: "16px",
          borderRadius: "30px",
          width: "200px",
          height: "50px",
        }}
        declineButtonStyle={{
          margin: "10px 10px 10px 0",
        }}
        expires={7}
      >
        Wir verwenden Cookies, um unsere Website und unseren Service zu
        optimieren.
      </CookieConsent>
    </Container>
  );
};
export default Cookies;

const Container = styled.div`
  & .bannerContainer {
    padding: 15px 30px !important;
    width: 95% !important;
    height: fit-content;
    top: 90%;
    left: 50%;
    transform: translate(2%, 0%);
    border-radius: 60px;
    margin-bottom: 2%;
  }
  & .btn {
    transition: all 0.4s ease !important;
    background-color: #fff !important;
    border: 2px solid #fff !important;
    &:hover {
      background-color: transparent !important;
      border: 2px solid #fff !important;
      color: #fff !important;
    }
  }
  @media screen and (max-width: 500px) {
    & .bannerContainer {
      border-radius: 20px;
      margin-bottom: 2%;
      width: 95% !important;
      height: fit-content;
      top: 50%;
      left: 50%;
      transform: translate(3%, 90%);
    }
  }
`;
