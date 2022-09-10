import { device } from "../../../public/breakpoints";
import styled from "styled-components";
import { BtnBlockWhite, ContactDrawer } from "../component";
import Image from "next/image";

const RegisterCTA = () => {
  return (
    <Container>
      <Image
        blurDataURL={"/assets/RegisterCTA.jpeg"}
        placeholder="blur"
        alt="businesswoman-motivating-her-team-members-in-a-meeting"
        src={"/assets/RegisterCTA.jpeg"}
        layout="fill"
        objectFit="cover"
      />
      <div className="overlay"></div>
      <h5>Möchten Sie an dem Kurs teilnehmen?</h5>
      <ContactDrawer />
    </Container>
  );
};

export default RegisterCTA;

// ================== STYLED COMPONENTS ==============
const Container = styled.div`
  max-width: 300px;
  height: 300px;
  overflow: hidden;
  position: relative;
  border-radius: 10px;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  & img {
    z-index: -2;
    position: absolute;
    top: 0;
    left: 0;
    transition: all 1s ease;
  }
  & .overlay {
    width: 100%;
    height: 100%;
    background-color: ${({ theme }) => theme.color.secondary};
    opacity: 0.7;
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
  }
  & h5 {
    color: ${({ theme }) => theme.color.accent1};
    margin: 0;
    margin-bottom: 1rem;
    z-index: 1;
  }
  &:hover {
    & img {
      transform: scale(1.1);
    }
  }
  @media screen and (max-width: 980px) {
    max-width: 45%;
    height: 450px;
  }
  @media ${device.tablet} {
    &:hover {
      & img {
        transform: none;
      }
    }
  }
  @media ${device.mobileL} {
    max-width: 100%;
    width: 100%;
  }
`;
