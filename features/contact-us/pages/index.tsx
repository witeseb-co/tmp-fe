"use client";

import {
  Container,
  SimpleGrid,
  Box,
  AspectRatio,
  Divider,
} from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import { Contact } from "../components";

const Page = () => {
  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 20 }}
      paddingX={{ base: 4, md: 6 }}
    >
      <SimpleGrid columns={1} gap={{ base: 8, md: 4 }}>
        <Contact />
      </SimpleGrid>

      <Divider marginY={{ base: 10, md: 20 }} />

      <AspectRatio
        ratio={{ base: 327 / 202, xl: 1104 / 451 }}
        className="map"
        borderRadius={{ base: "xl", lg: "3xl" }}
        overflow="hidden"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3873.2660898201566!2d99.72201187600915!3d13.883031386522712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e3107be4c09f53%3A0x12bb4f7650805008!2z4LmC4Lij4LiH4LmA4Lij4Li14Lii4LiZ4LiX4LmI4Liy4Lih4Liw4LiB4Liy4Lib4Li44LiN4Liq4Li04Lij4Li04Lin4Li04LiX4Lii4Liy!5e0!3m2!1sth!2sth!4v1726405917286!5m2!1sth!2sth"
          allowFullScreen
          loading="lazy"
        />
      </AspectRatio>
    </Container>
  );
};

export default Page;
