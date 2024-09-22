import {
  Container,
  AspectRatio,
  SimpleGrid,
  VStack,
  Text,
  Divider,
  Box,
} from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import Image from "next/image";
import SchoolImage from "@/public/images/school-info/school.jpg";

const Section1 = () => {
  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 12 }}
      paddingX={{ base: 4, md: 6 }}
    >
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginX="auto"
      >
        ประวัติโรงเรียน
      </HeadingUnderline>

      <AspectRatio
        ratio={53 / 16}
        height={{ base: 200, md: 250, lg: 400 }}
        marginTop={8}
        overflow="hidden"
        borderRadius="xl"
      >
        <Image
          src={SchoolImage}
          alt="school"
          style={{ objectFit: "contain" }}
          quality={99}
          priority
          fill
        />
      </AspectRatio>
    </Container>
  );
};

export default Section1;
