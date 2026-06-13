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
} from "@/features/home/components";
import type { NewsItem } from "@/libs/strapi";

const HomePage = ({
  events,
  pressReleases,
}: {
  events: NewsItem[];
  pressReleases: NewsItem[];
}) => {
  return (
    <>
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 18, lg: 12 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <FirstBanner />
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
