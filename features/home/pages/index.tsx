"use client";

import { Container, Divider } from "@chakra-ui/react";
import {
  FirstBanner,
  SecondBanner,
  PressReleaseNews,
  HeroSchool,
  SubjectGroup,
  EventNews,
} from "@/features/home/components";

const HomePage = () => {
  return (
    <>
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 10, lg: 20 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <FirstBanner />
        <SecondBanner />
      </Container>
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <HeroSchool />
      <PressReleaseNews />
      <SubjectGroup />
      <EventNews />
    </>
  );
};
export default HomePage;
