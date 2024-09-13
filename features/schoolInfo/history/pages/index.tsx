"use client";
import {
  Section1,
  Section2,
  Section3,
  Section4,
} from "@/features/schoolInfo/history/components";
import { Container, Divider } from "@chakra-ui/react";

const Page = () => {
  return (
    <>
      <Section1 />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <Section2 />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <Section3 />
      <Container maxWidth="container.xl">
        <Divider padding={0} />
      </Container>
      <Section4 />
    </>
  );
};

export default Page;
