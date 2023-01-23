import { useState } from "react";
import { Modal, useMantineTheme } from "@mantine/core";
import styled from "styled-components";
import { device } from "../../../public/breakpoints";
import { ContactFormDrawer } from "./index";
import Link from "next/link";

const ContactModal = ({style}) => {
  const [opened, setOpened] = useState(false);
  const theme = useMantineTheme();

  return (
    <>
      <Modal
        transition="scale-y"
        transitionDuration={600}
        transitionTimingFunction="ease"
        opened={opened}
        onClose={() => setOpened(false)}
        size="xl"
        overlayColor={
          theme.colorScheme === "dark"
            ? theme.colors.dark[9]
            : theme.colors.gray[2]
        }
        overlayOpacity={0.55}
        overlayBlur={3}
        style={{ paddingTop: 50, paddingBottom: 50 }}
        title="Stellen Sie sich vor!"
      >
        <h4 style={{ margin: 0 }}>Anmeldung Fomular</h4>
        <p style={{ marginBottom: 30, fontSize: "0.9rem" }}>
          Hinweis: Sie können Ihre Einwilligung jederzeit für die Zukunft per
          E-Mail an service@ba-bildungsakademie.de widerrufen. Detaillierte
          Informationen zum Umgang mit Nutzerdaten finden Sie in unserer
          <Link style={{ color: "green" }} href={"/datenschutzerklarung"}>
            Datenschutzerklärung.
          </Link>
        </p>
        <ContactFormDrawer />
      </Modal>
      <Button style={style} onClick={() => setOpened(true)}>Jetzt anmelden!</Button>
    </>
  );
};

export default ContactModal;

// =================== STYLED COMPONENTS =======================

const Button = styled.button`
  padding: 10px 25px;
  border-radius: 25px;
  outline: none;
  border: 2px solid ${({ theme }) => theme.color.accent1};
  background-color: transparent;
  color: ${({ theme }) => theme.color.accent1};
  font-size: 1.001rem;
  z-index: 1;
  cursor: pointer;
  max-width: 200px;
  transition: all 0.4s ease;
  &:hover {
    color: ${({ theme }) => theme.color.secondary};
    background-color: ${({ theme }) => theme.color.accent1};
  }
  &:active {
    transform: scale(0.9);
  }
`;
