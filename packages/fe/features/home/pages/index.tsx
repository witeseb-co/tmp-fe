"use client";

import { Container, Divider } from "@chakra-ui/react";
import {
  FirstBanner,
  SecondBanner,
  PressReleaseNews,
  HeroSchool,
  SubjectGroup,
  EventNews,
  Schema,
  HomePopup,
} from "@/features/home/components";
import type { HeroBanner, NewsItem, PopupBanner } from "@/libs/strapi";

const HomePage = ({
  events,
  pressReleases,
  heroBanners,
  popup,
}: {
  events: NewsItem[];
  pressReleases: NewsItem[];
  heroBanners: HeroBanner[];
  popup: PopupBanner | null;
}) => {
  return (
    <>
      <HomePopup popup={popup} />
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 18, lg: 12 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <FirstBanner banners={heroBanners} />
        <SecondBanner />
      </Container>

      <HeroSchool />

      <PressReleaseNews items={pressReleases} />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <EventNews items={events} />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>

      <Schema />
      <SubjectGroup />
    </>
  );
};
export default HomePage;
