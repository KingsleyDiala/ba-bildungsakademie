import React, { useState } from "react";
import { Modal, Button, Group } from "@mantine/core";
import styled from "styled-components";

const Thankyou = () => {
  const [opened, setOpened] = useState(true);
  
  return (
    <Modal
      transition='scale-y'
      transitionDuration={700}
      transitionTimingFunction="ease"
      centered
      lockScroll
      withCloseButton={false}
      opened={opened}
      onClose={() => setOpened(false)}
      title=""
    >
      <Container>
        <h4>Wir haben Ihre Anfrage erhalten.</h4>
        <p>
          Wir bitten Sie um Geduld, während wir Ihre Anfrage bearbeiten. Wir
          werden so schnell wie möglich auf Sie zurückkommen.
        </p>
        <button onClick={() => setOpened(false)}>Ok</button>
      </Container>
    </Modal>
  );
}

export default Thankyou;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-bottom: 3rem;
  text-align: center;
  & button {
    padding: 15px 70px;
    background-color: ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.primary};
    border: 2px solid ${({ theme }) => theme.color.secondary};
    border-radius: 5px;
    font-size: 1rem;
    margin-top: 2rem;
    cursor: pointer;
    transition: all .3s ease;
    &:hover {
      background-color: ${({ theme }) => theme.color.primary};
      color: ${({ theme }) => theme.color.secondary};
      border: 2px solid ${({ theme }) => theme.color.secondary};
    }
  }
`;
