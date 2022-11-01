import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";

const MapSection = () => {

  // Handles the submit event on form submit
  const handleSubmit = async (event) => {
    // Prevent window from reloading
    event.preventDefault();

    // Get data from from.
    const data = {
      name: event.target.name.value,
      email: event.target.email.value,
      subject: event.target.subject.value,
      message: event.target.message.value,
    };

    // Send the data to the server in JSON format.
    let JSONdata = JSON.stringify(data);

    // Api endpoint where we send form data.
    const endpoint = "/api/contact";

    // Form the request for sending data to the server
    const options = {
      method: "POST",
      headers: {
        'Accept': 'application/json, text/plain, */*',
        "Content-Type": "application/json",
      },
      body: JSONdata,
    };
    // Send the form data to our forms API on vercel and get a response.
    const response = await fetch(endpoint, options).then(
      (res) => {
        if (res.status === 200) {
          console.log('Response Succeeded!');
        }
      }
    );

    // Get the response data from server as JSON.
    const result = await response.json()
    alert(`This is the submited form data: ${result.data}`)

  }


  return (
    <Section>
      <Container>
        <MapContainer>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2510.462363088143!2d11.030420217443845!3d51.0076065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a46d6350e2b001%3A0x2088472a8c05365c!2sBA%20Bildungsakademie%20GmbH!5e0!3m2!1sen!2sde!4v1656697951390!5m2!1sen!2sde"
            style={{ border: "0" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </MapContainer>
        <FormContainer>
          <TopContainer>
            <h4> Eine Nachricht senden </h4>
            <p>
              Hinterlassen Sie uns eine Nachricht und wir melden uns innerhalb
              eines Tages bei Ihnen.
            </p>
          </TopContainer>
          <form onSubmit={handleSubmit}>
            <label>
              Ihr Name <br />
              <input
                id="name"
                type={"text"}
                name="name"
                required
              />
            </label>
            <label>
              Ihre Email <br />
              <input
                id="email"
                type={"email"}
                name="email"
                required
              />
            </label>
            <label>
              Betreff <br />
              <input
                id="subject"
                type={"text"}
                name="subject"
                required
              />
            </label>
            <label>
              Ihre Nachricht <br />
              <textarea name="message" required id="message" />
            </label>
            <input
              className="submit"
              type={"submit"}
              value={`Einreichen`}
            />
          </form>
        </FormContainer>
      </Container>
    </Section>
  );
};

export default MapSection;

// ========================= STYLED COMPONENTS ========================
const Section = styled.div`
  width: 100%;
  height: fit-content;
  position: relative;
  top: 120px;
  display: flex;
  justify-content: center;
  align-items: center;
  @media ${device.tablet} {
    top: 97px;
  }
`;
const Container = styled.div`
  width: 80%;
  max-width: 1232px;
  height: fit-content;
  display: flex;
  column-gap: 4rem;
  justify-content: space-between;
  align-items: center;
  padding: 100px 0;
  @media ${device.laptop} {
    width: 90%;
    column-gap: 2rem;
  }
  @media ${device.tablet} {
    flex-direction: column-reverse;
    row-gap: 4rem;
    padding: 80px 0;
  }
  @media ${device.mobileL} {
    width: 100%;
    padding-bottom: 0;
  }
`;
const MapContainer = styled.div`
  width: 50%;
  height: 650px;
  position: relative;
  transition: all 0.4s ease;
  &:hover {
    box-shadow: 5px 5px 10px 3px rgba(0, 0, 0, 0.1);
  }
  & iframe {
    width: 100%;
    height: 100%;
  }
  @media ${device.tablet} {
    width: 100%;
  }
`;
const FormContainer = styled.div`
  height: fit-content;
  width: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  row-gap: 2rem;
  & form {
    width: 100%;
    height: fit-content;
    display: flex;
    justify-content: center;
    flex-direction: column;
    row-gap: 2rem;
  }
  & input {
    width: 100%;
    height: 45px;
    border-radius: 5px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    font-size: 1rem;
    padding: 0px 15px;
    margin-top: 5px;
    transition: all 0.4s ease;
    &:focus {
      outline: none;
      box-shadow: 5px 5px 10px 3px rgba(0, 0, 0, 0.1);
    }
  }
  & textarea {
    width: 100%;
    height: 100px;
    border-radius: 5px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    margin-top: 5px;
    padding: 15px 20px;
    font-size: 1rem;
    font-family: "Roboto";
    transition: all 0.4s ease;
    &:focus {
      outline: none;
      box-shadow: 5px 5px 10px 3px rgba(0, 0, 0, 0.1);
    }
  }
  & .submit {
    width: 170px;
    height: 50px;
    border-radius: 25px;
    background-color: transparent;
    border: 2px solid ${({ theme }) => theme.color.secondary};
    cursor: pointer;
    color: ${({ theme }) => theme.color.secondary};
    transition: all 0.4s ease;
    font-weight: 500;
    &:hover {
      background-color: ${({ theme }) => theme.color.secondary};
      color: ${({ theme }) => theme.color.primary};
    }
    &:active {
      transform: scale(0.8);
    }
  }
  @media ${device.tablet} {
    width: 100%;
  }
  @media ${device.mobileL} {
    width: 90%;
  }
`;
const TopContainer = styled.div`
  & p {
    width: 90%;
    opacity: 0.7;
  }
  & h4 {
    margin: 0;
  }
`;
