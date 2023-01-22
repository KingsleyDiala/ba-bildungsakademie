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
              <h6>DEUTSCH</h6>

              <Link href={"/kurs/[slug]"} as={"/kurs/deutsch-in-der-pflege"}>
                <a
                  className={
                    currentRoute === "/kurs/deutsch-in-der-pflege"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Detusch in der Pflege
                </a>
              </Link>
              <Divider />
              <Link
                href={"/kurs/[slug]"}
                as={`/kurs/deutsch-im-beruf-industrie`}
              >
                <a
                  className={
                    path === "/kurs/deutsch-im-beruf-industrie"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Deutsch im Beruf Industrie
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[slug]"} as={`/kurs/deutsch-im-beruf-bau`}>
                <a
                  className={
                    path === "/kurs/deutsch-im-beruf-bau"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Deutsch im Beruf Bau
                </a>
              </Link>
              <Divider />
              <Link
                href={"/kurs/[slug]"}
                as={`/kurs/deutsch-im-beruf-logistik`}
              >
                <a
                  className={
                    path === "/kurs/deutsch-im-beruf-logistik"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Deutsch im Beruf Logistik
                </a>
              </Link>
              <Divider />
              <Link href={"/kategorie/[kategorie]"} as={`/kategorie/deutsch`}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <a>Alle Angebote</a>
                  <ArrowRightAltIcon />
                </div>
              </Link>
            </Categories>

            <Categories>
              <h6>ENGLISCH</h6>

              <Link href={"/kurs/[slug]"} as={`/kurs/englisch-fur-logistik`}>
                <a
                  className={
                    path === "/kurs/englisch-fur-logistik"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Englisch für Logistik
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[slug]"} as={`/kurs/englisch-fur-meetings`}>
                <a
                  className={
                    path === "/kurs/englisch-fur-meetings"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Englisch für Meetings
                </a>
              </Link>
              <Divider />
              <Link href={"/kurs/[slug]"} as={`/kurs/technisches-englisch`}>
                <a
                  className={
                    path === "/kurs/technisches-englisch"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Technisches Englisch
                </a>
              </Link>
              <Divider />
              <Link
                href={"/kurs/[slug]"}
                as={`/kurs/englisch-fur-prasentation`}
              >
                <a
                  className={
                    path === "/kurs/englisch-fur-prasentation"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  Englisch für Präsentation
                </a>
              </Link>
              <Divider />
              <Link href={"/kategories/[kategorie]"} as={`/kategorie/englisch`}>
                <a
                  className={
                    path === "/kategorie/aktivierungscenter"
                      ? "active link kurse"
                      : "inActive link kurse"
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <a>Alle Angebote</a>
                    <ArrowRightAltIcon />
                  </div>
                </a>
              </Link>
            </Categories>
          </TopContainer>
          <BottomContainer>
            <Image
              alt="laughing-participants-of-language-course"
              placeholder="blur"
              blurDataURL="/assets/menu/laughing-participants-of-language-course-2021-08-26-15-43-45-utc Large.jpeg"
              objectFit="cover"
              layout="fill"
              src={
                "/assets/menu/laughing-participants-of-language-course-2021-08-26-15-43-45-utc Large.jpeg"
              }
            />
          </BottomContainer>
        </BoxLeft>
        <BoxRight>
          <div className="overlay"></div>
          <Image
            alt="educational-webinar-with-young-woman-teacher"
            objectFit="cover"
            placeholder="blur"
            blurDataURL={
              "/assets/menu/educational-webinar-with-young-woman-teacher-blogg-2022-11-15-21-40-10-utc Large.jpeg"
            }
            layout="fill"
            src={
              "/assets/menu/educational-webinar-with-young-woman-teacher-blogg-2022-11-15-21-40-10-utc Large.jpeg"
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
  width: 730px;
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
  width: 65%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  row-gap: 2rem;
`;
const BoxRight = styled.div`
  width: 32%;
  height: 420px;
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
  width: 250px;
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
