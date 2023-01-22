import React from "react";
import styled from "styled-components";
import Image from "next/image";
import { Divider } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

// Icon
import ArrowRightAltIcon from "@mui/icons-material/ArrowRightAlt";

const MegaMenu = () => {
  const router = useRouter();
  const currentRoute = router.pathname;
  const path = router.asPath;

  return (
    <Box className="noPadding">
      <Container>
        <BoxLeft>
          <TopContainer>
            <Categories>
              <h6>COACHING</h6>

              <Link href={"/kurs/[kurs]"} as={`/kurs/single-coaching`}>
                <a
                  className={
                    currentRoute === "/kurs/single-coaching"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Single Coaching
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[kurs]"} as={`/kurs/bewerbungstraining`}>
                <a
                  className={
                    currentRoute === "/kurs/bewerbungstraining"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Bewerbungstraining
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[kurs]"} as={`/kurs/motivations-coaching`}>
                <a
                  className={
                    currentRoute === "/kurs/motivations-coaching"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Motivations-Coaching
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[kurs]"} as={`/kurs/fahrlehrerausbildung`}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <a
                    className={
                      currentRoute === "/kurs/fahrlehrerausbildung"
                        ? "active link kurse"
                        : "inActive link kurse"
                    }
                  >
                    Fahrlehrerausbildung
                  </a>
                </div>
              </Link>
              <Divider />
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/coaching`}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <a
                    className={
                      currentRoute === "/kategorie/coaching"
                        ? "active link kurse"
                        : "inActive link kurse"
                    }
                  >
                    Alle Angebote
                  </a>
                  <ArrowRightAltIcon />
                </div>
              </Link>
            </Categories>
          </TopContainer>
        </BoxLeft>
        <BoxRight>
          <div className="overlay"></div>
          <Image
            alt="cheerful-business-coach-putting-sticky-notes-on-wh"
            objectFit="cover"
            placeholder="blur"
            blurDataURL={
              "/assets/menu/cheerful-business-coach-putting-sticky-notes-on-wh-2022-11-02-03-53-52-utc Large.jpeg"
            }
            layout="fill"
            src={
              "/assets/menu/cheerful-business-coach-putting-sticky-notes-on-wh-2022-11-02-03-53-52-utc Large.jpeg"
            }
          />
        </BoxRight>
      </Container>
    </Box>
  );
};

export default MegaMenu;

// =================== STYLED COMPONENTS =====================
const Box = styled.div`
  width: 480px;
  height: fit-content;
  border-radius: 15px;
  position: relative;
  cursor: default;
  /* animation: swipeInRight 0.3s; */

  @keyframes swipeInRight {
    from {
      right: -500px;
      opacity: 0;
    }
    to {
      right: -400px;
      opacity: 1;
    }
  }
`;
const Container = styled.div`
  z-index: 10;
  width: 100%;
  height: fit-content;
  padding: 20px;
  position: relative;
  display: flex;
  column-gap: 2rem;
  justify-content: center;
  align-items: flex-start;
  background-color: ${({ theme }) => theme.color.accent2};
  border-radius: 15px;
`;
const BoxLeft = styled.div`
  width: 65%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
`;
const BoxRight = styled.div`
  width: 270px;
  height: 300px;
  position: relative;
  overflow: hidden;
  border-radius: 15px;
`;
const TopContainer = styled.div`
  display: flex;
  column-gap: 1rem;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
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
      transform: scale(0.8);
    }
  }
`;
const Categories = styled.div`
  width: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 10px;
`;
const SubCategories = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 10px;
  & p {
    font-weight: 600;
    margin-left: 0;
  }
`;
const BottomContainer = styled.div`
  position: relative;
  width: 100%;
  height: 140px;
  overflow: hidden;
  border-radius: 15px;
`;
