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

const Section4 = () => {
  return (
    <Box>
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 10, lg: 16 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <HeadingUnderline
          as="h2"
          textAlign="left"
          fontWeight="normal"
          margin={{ base: "auto", md: "0" }}
        >
          วัฒนธรรมองค์กร
        </HeadingUnderline>
        <Text
          whiteSpace="pre-line"
          color="gray.600"
          textAlign={{ base: "center", md: "left" }}
        >
          {`
		  บุคลากรในโรงเรียนท่ามะกาวิทยาคม รักและศรัทธาในสถาบัน ร่วมมือมุ่งมั่นสร้างผู้เรียนให้มีคุณภาพ`}
        </Text>
      </Container>
    </Box>
  );
};

export default Section4;
