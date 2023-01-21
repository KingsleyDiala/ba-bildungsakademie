import React from "react";
import {
  TopHeader,
  MobileHeader,
  BottomHeader,
  TopBanner,
  Newsletter,
  TopFooter,
  MiddleFooter,
  BottomFooter,
  Events,
  Header2,
} from "../src/components/sections/index";
import { getEvents } from "./api/services/index";
import { Tooltip, ScrollToTopButton } from "../src/components/component/index";
import Meta from "../src/components/seo-Meta/seo-meta";

const Veranstaltungen = ({ events }) => {
  return (
    <>
      <Meta
        keywords={"'events' 'Veranstaltungen' 'Veranstaltung' 'event'"}
        title={"Veranstaltungen | BA Bildungsakademie"}
        description="Unsere kommenden Veranstaltungen"
      />
      <Tooltip />
      <ScrollToTopButton />
      <Header2 />
      <MobileHeader />
      <TopBanner
        text={"Veranstaltungen"}
        image={"/assets/events.jpeg"}
        alt={"concept-of-event-planning-and-work-planning-top"}
      />
      <Events events={events.events} />
      <Newsletter />
      <TopFooter />
      <MiddleFooter />
      <BottomFooter />
    </>
  );
};

export default Veranstaltungen;

// ==================== FETCH DATA FROM API =============

export const getStaticProps = async () => {
  const events = (await getEvents()) || [];

  return {
    props: { events },
    revalidate: 1,
  };
};
