import React from "react";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { Formik, Form, Field, ErrorMessage } from "formik";

const Newsletter = () => {
  return (
    <Section>
      <Container>
        <ContainerLeft>
          <h5> Abonnieren Sie den Newsletter </h5>
          <p>
            Möchten Sie unsere neuesten Nachrichten, Angebote und Sonderaktionen
            erhalten?
          </p>
        </ContainerLeft>
        <ContainerRight>
          <Formik
            initialValues={{ email: "" }}
            validate={(values) => {
              const errors = {};
              if (!values) {
                errors.email = "Required";
              } else if (
                !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
              ) {
                errors.email = "Ungültige E-Mail Adresse";
              }
              return errors;
            }}
            onSubmit={(values, { setSubmitting }) => {
              // post data to server
              alert(JSON.stringify(values, null, 2));
              setSubmitting(false);
            }}
          >
            {({ isSubmitting, dirty, handleReset }) => (
              <form>
                <div>
                  <Field
                    required
                    placeholder="jemandem@beispiel.com"
                    type="email"
                    name="email"
                  />
                  <ErrorMessage
                    className="error"
                    name="email"
                    component="span"
                  />
                </div>
                <Button> Abonnieren </Button>
              </form>
            )}
          </Formik>
        </ContainerRight>
      </Container>
    </Section>
  );
};

export default Newsletter;

// ================ STYLED COMPONENTS ================
const Section = styled.section`
  overflow: hidden;
  position: relative;
  top: 120px;
  width: 100%;
  height: fit-content;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f2f4f7;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  height: fit-content;
  width: 80%;
  max-width: 1232px;
  display: flex;
  column-gap: 2rem;
  justify-content: space-between;
  align-items: center;
  padding: 100px 0;
  @media ${device.laptop} {
    width: 90%;
  }
  @media ${device.tablet} {
    flex-direction: column;
    row-gap: 2rem;
    padding: 80px 0;
  }
`;
const ContainerLeft = styled.div`
  height: fit-content;
  width: 40%;
  & h5 {
    margin-top: 0;
    margin-bottom: 1.4rem;
    opacity: 0.9;
    font-size: 1.5rem;
  }
  & p {
    opacity: 0.6;
    font-size: 1rem;
  }
  @media ${device.tablet} {
    width: 100%;
  }
`;
const ContainerRight = styled.div`
  display: flex;
  flex-direction: row;
  column-gap: 1rem;
  width: 50%;
  position: relative;
  align-items: center;
  justify-content: center;
  & form {
    display: flex;
    width: 100%;
    height: fit-content;
    column-gap: 1rem;
    align-items: flex-end;
    & div {
      display: flex;
      flex-direction: column-reverse;
      row-gap: 0.5rem;
      position: relative;
      width: 100%;
      height: fit-content;
      & .error {
        padding-left: 20px;
        color: red;
        opacity: 0.7;
      }
    }
  }
  & input {
    width: 100%;
    height: 50px;
    padding: 10px 30px;
    font-size: 1rem;
    border-radius: 30px;
    background-color: lightgray;
    border: none;
    transition: all 0.4s ease;
    &:hover {
      outline-color: ${({ theme }) => theme.color.secondary};
    }
    &:active {
      box-shadow: 4px 5px 10px 3px rgba(0, 0, 0, 0.3);
      outline-color: ${({ theme }) => theme.color.secondary};
    }
    &:focus {
      box-shadow: 4px 5px 10px 3px rgba(0, 0, 0, 0.2);
      outline: none;
    }
  }
  @media screen and (max-width: 1118px) {
    & form {
      flex-direction: column;
      row-gap: 1rem;
    }
  }
  @media ${device.laptop} {
    width: 58%;
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.mobileL} {
    & form {
      flex-direction: column;
      row-gap: 1rem;
    }
    & input {
      width: 100%;
    }
  }
`;
const Button = styled.button`
  height: 50px;
  outline: none;
  background-color: ${({ theme }) => theme.color.secondary};
  border: 2px solid ${({ theme }) => theme.color.secondary};
  padding: 14px 50px;
  color: ${({ theme }) => theme.color.primary};
  border-radius: 30px;
  cursor: pointer;
  font-size: 15px;
  transition: all 0.4s ease;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  column-gap: 10px;
  &:hover {
    color: ${({ theme }) => theme.color.secondary};
    background-color: transparent;
    border: 2px solid ${({ theme }) => theme.color.secondary};
  }
  &:active {
    transform: scale(0.8);
  }
  @media screen and (max-width: 1118px) {
    width: 100%;
  }
  @media ${device.mobileL} {
    width: 100%;
  }
`;
