import React from "react";
import styled from "styled-components";
import Image from "next/image";
import { Divider } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

const MegaMenu = () => {
  const router = useRouter();
  const currentRoute = router.pathname;

  return (
    <Box className="megaMenu">
      <Container>
        <BoxLeft>
          <TopContainer>
            <Categories>
              <h6>KATEGORIEN</h6>

              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/deutsch`}>
                <a
                  className={
                    currentRoute === "/deutsch"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Deutsch
                </a>
              </Link>
              <Divider />
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/englisch`}>
                <a>Englisch</a>
              </Link>
              <Divider />
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/coaching`}>
                <a>Coaching</a>
              </Link>
              <Divider />
              <Link
                href={"/kategorie/[kategorie]"}
                as={`/kategorie/geschaftlich`}
              >
                <a>Geschäftlich</a>
              </Link>
              <Divider />
              <Link
                href={"/kategorie/[kategorie]"}
                as={`/kategorie/vermittlung`}
              >
                <a>Vermittlung</a>
              </Link>
            </Categories>
            <Highlights>
              <h6>HIGHLIGHTS</h6>
              <Link href={"/kurs/[kurs]"} as={`/kurs/bewerbungstraining`}>
                <a>Bewerbungstraining</a>
              </Link>
              <Divider />
              <Link href={"/kurs/[kurs]"} as={`/kurs/motivations-coaching`}>
                <a>Motivationscoaching</a>
              </Link>
              <Divider />
              <Link href={"/weiterbildung"}>
                <a>Weiterbildung</a>
              </Link>
              <Divider />
              <Link href={"/umschulung"}>
                <a>Umschulung</a>
              </Link>
              <Divider />
              <Link href={"/bildungsgutschein"}>
                <a>Bildungsgutschein</a>
              </Link>
            </Highlights>
          </TopContainer>
          <BottomContainer>
            <Image
              placeholder="blur"
              blurDataURL="/assets/megaMenu2.jpg"
              objectFit="cover"
              layout="fill"
              src={"/assets/megaMenu2.jpg"}
            />
          </BottomContainer>
        </BoxLeft>
        <BoxRight>
          <div className="overlay"></div>
          <Image
            objectFit="cover"
            placeholder="blur"
            blurDataURL={"/assets/megaMenu1.jpg"}
            layout="fill"
            src={"/assets/megaMenu1.jpg"}
          />
        </BoxRight>
      </Container>
    </Box>
  );
};

export default MegaMenu;

// =================== STYLED COMPONENTS =====================
const Box = styled.div`
  width: 700px;
  height: fit-content;
  padding-top: 20px;
  border-radius: 15px;
  position: absolute;
  animation: swipeInRight 0.3s;
  top: 1rem;
  right: -300px;

  @keyframes swipeInRight {
    from {
      right: -400px;
      opacity: 0;
    }
    to {
      right: -300px;
      opacity: 1;
    }
  }
`;
const Container = styled.div`
  z-index: 10;
  width: 700px;
  height: fit-content;
  padding: 30px;
  position: relative;
  display: flex;
  column-gap: 2rem;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.color.accent2};
  border-radius: 15px;
`;
const BoxLeft = styled.div`
  width: 60%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
`;
const BoxRight = styled.div`
  width: 40%;
  height: 420px;
  position: relative;
  overflow: hidden;
  border-radius: 15px;
`;
const TopContainer = styled.div`
  display: flex;
  column-gap: 2rem;
  & h6 {
    margin: 0 0 10px 0;
  }
  & a {
    transition: all 0.4s ease;
  }
  & a:hover {
    cursor: pointer;
    padding-left: 10px;
    color: ${({ theme }) => theme.color.lightBlue};
    &:active {
      transform: scale(.8);
    }
  }
`;
const Categories = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 10px;
`;
const Highlights = styled.div`
  row-gap: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 50%;
`;
const BottomContainer = styled.div`
  position: relative;
  width: 100%;
  height: 140px;
  overflow: hidden;
  border-radius: 15px;
`;
