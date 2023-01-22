import React from "react";
import styled from "styled-components";
import Image from "next/image";
import { Divider } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

const VermittlungenMenu = () => {
  const router = useRouter();
  const currentRoute = router.pathname;
  const path = router.asPath;

  return (
    <Box className="noPadding">
      <Container>
        <BoxLeft>
          <TopContainer>
            <Categories>
              <h6>VERMITTLUNGEN</h6>

              <Link
                href={"/kurs/[kurs]"}
                as={`/kurs/vorbereitungslehrgang-fur-buromanagement-industriekaufmann`}
              >
                <a
                  className={
                    currentRoute ===
                    "/kurs/vorbereitungslehrgang-fur-buromanagement-industriekaufmann"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Büromanagement für Industriekaufmamm/-frau
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[kurs]"} as={`/kurs/fahrlehrerausbildung`}>
                <a
                  className={
                    currentRoute === "/kurs/fahrlehrerausbildung"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Fahrlehrerausbildung
                </a>
              </Link>
            </Categories>
          </TopContainer>
        </BoxLeft>
        <BoxRight>
          <div className="overlay"></div>
          <Image
            alt="shot-of-an-attractive-young-businesswoman-sitting"
            objectFit="cover"
            placeholder="blur"
            blurDataURL={
              "/assets/menu/shot-of-an-attractive-young-businesswoman-sitting-2022-10-07-21-21-48-utc Large.jpeg"
            }
            layout="fill"
            src={
              "/assets/menu/shot-of-an-attractive-young-businesswoman-sitting-2022-10-07-21-21-48-utc Large.jpeg"
            }
          />
        </BoxRight>
      </Container>
    </Box>
  );
};

export default VermittlungenMenu;

// =================== STYLED COMPONENTS =====================
const Box = styled.div`
  width: 460px;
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
