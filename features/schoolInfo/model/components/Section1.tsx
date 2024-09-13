import { Container, Flex } from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import Image from "next/image";
import LayoutImage from "@/public/images/school-info/model.jpg";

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
        การบริหารงาน
      </HeadingUnderline>

      <Flex marginTop={10} alignItems="center" justifyContent="center">
        <Image src={LayoutImage} alt="การบริหารงาน" quality={99} priority />
      </Flex>
    </Container>
  );
};

export default Section1;
