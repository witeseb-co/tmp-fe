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

const HomePage = () => {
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

      <PressReleaseNews />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <EventNews />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>

      <Schema />
      <SubjectGroup />
    </>
  );
};
export default HomePage;
