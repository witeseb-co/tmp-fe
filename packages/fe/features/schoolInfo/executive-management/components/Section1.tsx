import { Container, Flex, Box } from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import Image from "next/image";
import LayoutImage from "@/public/images/school-info/executive-generation.jpg";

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
        ทำเนียบบุคลากร
      </HeadingUnderline>

      <Flex marginTop={12} alignItems="ทำเนียบบุคลากร" justifyContent="center">
        <Box rounded="md" overflow="hidden" boxShadow="dark-lg">
          <Image src={LayoutImage} alt="school" quality={99} priority />
        </Box>
      </Flex>
    </Container>
  );
};

export default Section1;
