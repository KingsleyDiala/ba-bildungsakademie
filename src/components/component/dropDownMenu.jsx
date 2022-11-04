import React from "react";
import styled, { keyframes } from "styled-components";
import Image from "next/image";
import { Divider } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";


const dropDownMenu = () => {
  // const router = useRouter();
  // const currentRoute = router.pathname;
  // const path = router.asPath;

  return (
    null
    // <Box className="megaMenu">
    //   <Container>
    //     <BoxLeft>
    //       <TopContainer>
    //         <Categories style={{ width: "150px" }}>
    //           <h6>KATEGORIEN</h6>

    //           <Link href={"/kategorie/[kategorie]"} as={`/kategorie/deutsch`}>
    //             <a
    //               className={
    //                 currentRoute === "/deutsch"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Deutsch
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/kategorie/[kategorie]"} as={`/kategorie/englisch`}>
    //             <a
    //               className={
    //                 path === "/kategorie/englisch"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Englisch
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/kategorie/[kategorie]"} as={`/kategorie/coaching`}>
    //             <a
    //               className={
    //                 path === "/kategorie/coaching"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Coaching
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kategorie/[kategorie]"}
    //             as={`/kategorie/geschaftlich`}
    //           >
    //             <a
    //               className={
    //                 path === "/kategorie/geschaftlich"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Geschäftlich
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kategorie/[kategorie]"}
    //             as={`/kategorie/arbeitsvermittlung`}
    //           >
    //             <a
    //               className={
    //                 path === "/kategorie/arbeitsvermittlung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Vermittlung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kategorie/[kategorie]"}
    //             as={`/kategorie/weiterbildung`}
    //           >
    //             <a
    //               className={
    //                 path === "/kategorie/weiterbildung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Weiterbildung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kategorie/[kategorie]"}
    //             as={`/kategorie/fahrschule`}
    //           >
    //             <a
    //               className={
    //                 path === "/kategorie/fahrschule"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Fahrschule
    //             </a>
    //           </Link>
    //         </Categories>

    //         <Categories style={{ width: "220px" }}>
    //           <h6>AKTIVIERUNGSCENTER</h6>

    //           <Link href={"/kurs/[slug]"} as={`/kurs/motivations-coaching`}>
    //             <a
    //               className={
    //                 path === "/kurs/motivations-coaching"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Motivationscoaching
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/kurs/[slug]"} as={`/kurs/bewerbungstraining`}>
    //             <a
    //               className={
    //                 path === "/kurs/bewerbungstraining"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Bewerbungstraining
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/job-coaching"}>
    //             <a
    //               className={
    //                 path === "/job-coaching"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Job Coaching
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kurs/[slug]"}
    //             as={`/kurs/deutsch-bei-der-arbeit-gastfreundschaft`}
    //           >
    //             <a
    //               className={
    //                 path === "/kurs/deutsch-bei-der-arbeit-gastfreundschaft"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Aktivierungsmaßnahme Gastronomie
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/stabilisierung-in-eine-beschaftigung"}>
    //             <a
    //               className={
    //                 path === "/stabilisierung-in-eine-beschaftigung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Stabilisierung in eine Beschäftigung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/begleitung-und-coaching"}>
    //             <a
    //               className={
    //                 path === "/begleitung-und-coaching"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Begleitung & Coaching
    //             </a>
    //           </Link>
    //         </Categories>

    //         {/* ======================= HIGHLIGHTS ===================== */}
    //         <Categories style={{ width: "200px" }}>
    //           <h6>HIGHLIGHTS</h6>
    //           <Link href={"/kurs/[slug]"} as={`/kurs/bewerbungstraining`}>
    //             <a
    //               className={
    //                 path === "/kurs/bewerbungstraining"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Bewerbungstraining
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/kurs/[kurs]"} as={`/kurs/motivations-coaching`}>
    //             <a
    //               className={
    //                 path === "/kurs/motivations-coaching"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Motivationscoaching
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/weiterbildung"}>
    //             <a
    //               className={
    //                 path === "/weiterbildung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Weiterbildung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/umschulung"}>
    //             <a
    //               className={
    //                 path === "/umschulung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Umschulung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/bildungsgutschein"}>
    //             <a
    //               className={
    //                 path === "/bildungsgutschein"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Bildungsgutschein
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/bildungsgutschein"}>
    //             <a
    //               className={
    //                 path === "/kurs/fahrlehrerausbildung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Fahrlehrerausbildung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link
    //             href={"/kurs/[slug]"}
    //             as={`/kurs/fahrschulbetriebswirtschaft-bwl`}
    //           >
    //             <a
    //               className={
    //                 path === "/kurs/fahrschulbetriebswirtschaft-bwl"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Fahrschulbetriebswirtschaft
    //             </a>
    //           </Link>
    //         </Categories>

    //         {/* ================= VERMITTLUNG ================= */}
    //         <Categories style={{ width: "200px" }}>
    //           <h6>VERMITTLUNG</h6>

    //           <Link href={"/arbeitsvermittlung"}>
    //             <a
    //               className={
    //                 currentRoute === "/arbeitsvermittlung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Arbeitsvermittlung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/bildungsgutschein"}>
    //             <a
    //               className={
    //                 currentRoute === "/bildungsgutschein"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Bildungsgutschein
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/anmeldung"}>
    //             <a
    //               className={
    //                 currentRoute === "/anmeldung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Arbeitsvermittlungsgutschein
    //             </a>
    //           </Link>
    //         </Categories>

    //         {/* ================= SPRACHEN ================= */}
    //         <Categories style={{ width: "150px" }}>
    //           <h6>SPRACHEN</h6>

    //           <Link href={"/deutsch"}>
    //             <a
    //               className={
    //                 path === "/deutsch"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Deutsch
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/englisch"}>
    //             <a
    //               className={
    //                 path === "/englisch"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Englisch
    //             </a>
    //           </Link>
    //         </Categories>

    //         {/* ================= DIE BILDUNGSAKADEMIE ================= */}
    //         <Categories>
    //           <h6>BILDUNGSAKADEMIE</h6>

    //           <Link href={"/weiterbildung"}>
    //             <a
    //               className={
    //                 currentRoute === "/weiterbildung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Weiterbildung
    //             </a>
    //           </Link>
    //           <Divider />
    //           <Link href={"/umschulung"}>
    //             <a
    //               className={
    //                 currentRoute === "/umschulung"
    //                   ? "active link kurse"
    //                   : "inActive link kurse"
    //               }
    //             >
    //               Umschulung
    //             </a>
    //           </Link>
    //         </Categories>
    //       </TopContainer>
    //       <BottomContainer>
    //         <Image
    //           alt="business woman smiling on the phone"
    //           placeholder="blur"
    //           blurDataURL="/assets/megaMenu2.jpg"
    //           objectFit="cover"
    //           layout="fill"
    //           src={"/assets/megaMenu2.jpg"}
    //         />
    //       </BottomContainer>
    //     </BoxLeft>
    //   </Container>
    // </Box>
  );
};

export default dropDownMenu;

// =================== STYLED COMPONENTS =====================
const swipeInRight = keyframes`
  0% { right: -700px; opacity: 0}
  100% { right: -550px; opacity: 1;}
`;
const swipeInRight2 = keyframes`
  0% { right: -400px; opacity: 0}
  100% { right: -200px; opacity: 1;}
`;
const Box = styled.div`
  width: fit-content;
  height: fit-content;
  padding-top: 20px;
  border-radius: 15px;
  position: absolute;
  animation: ${swipeInRight} 0.3s;
  top: 1rem;
  right: -550px;

  @media screen and (max-width: 1333px) {
    right: -200px;
    animation: ${swipeInRight2} 0.3s;
  }
`;
const Container = styled.div`
  z-index: 10;
  width: 100%;
  height: fit-content;
  padding: 30px 40px;
  position: relative;
  display: flex;
  column-gap: 2rem;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.color.accent2};
  border-radius: 15px;
`;
const BoxLeft = styled.div`
  width: fit-content;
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
    font-size: 1.1rem;
    margin: 0 0 10px 0;
  }
  & a:hover {
    cursor: pointer;
    padding-left: 10px;
    color: ${({ theme }) => theme.color.lightBlue};
    &:active {
      transform: scale(0.8);
    }
  }
  @media screen and (max-width: 1333px) {
    flex-wrap: wrap;
    width: 700px;
    row-gap: 2rem;
  }
`;
const Categories = styled.div`
  width: 1fr;
  display: flex;
  flex-direction: column;
  justify-content: center;
  row-gap: 10px;
  & a {
    transition: all 0.4s ease;
    & .active {
      color: ${({ theme }) => theme.color.lightBlue};
      &:hover {
        color: ${({ theme }) => theme.color.lightBlue};
      }
    }
  }
  @media screen and (max-width: 1333px) {
    max-width: 1fr;
    position: relative;
  }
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
  height: 180px;
  overflow: hidden;
  border-radius: 15px;
`;
