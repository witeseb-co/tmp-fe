import {
  SimpleGrid,
  Flex,
  Text,
  VStack,
  Container,
  Box,
  Icon,
  Link as ChakraLink,
  HStack,
  Divider,
} from "@chakra-ui/react";
import { navbarLinks } from "./constants";
import Link from "next/link";
import { FaFacebook, FaPhone } from "react-icons/fa6";

const Footer = () => {
  return (
    <Box as="footer" backgroundColor="brand.primary">
      <Container
        as={SimpleGrid}
        maxW="container.xl"
        columns={{ base: 1, md: 2, lg: 4 }}
        gap={{ base: 8, lg: 12 }}
        color="white"
        paddingY={{ base: 8, md: 8, lg: "12" }}
        paddingX={{ base: 4, md: 6 }}
      >
        <VStack alignItems={{ base: "center", md: "flex-start" }}>
          <Text
            as="address"
            fontStyle="normal"
            whiteSpace="pre-line"
            textAlign={{ base: "center", md: "left" }}
          >
            {`โรงเรียนท่ามะกาปุญสิริวิทยา
						65 หมู่ 5 ตำบลเขาสามสิบหาบ อำเภอท่ามะกา จังหวัดกาญจนบุรี 71120`}
          </Text>
        </VStack>
        <VStack alignItems={{ base: "center", md: "flex-start" }}>
          {navbarLinks?.map((link) => {
            return (
              <Text
                key={link.slug}
                as={Link}
                href={link.link}
                _hover={{ textDecoration: "underline" }}
                textAlign={{ base: "center", md: "left" }}
              >
                {link.label}
              </Text>
            );
          })}
        </VStack>
        <VStack
          gap={{ base: 4, lg: 8 }}
          alignItems={{ base: "center", md: "flex-start" }}
          justifyContent="space-between"
        >
          <VStack alignItems={{ base: "center", md: "flex-start" }}>
            <Text textAlign={{ base: "center", md: "left" }}>อีเมล:</Text>
            <Text
              as="a"
              fontStyle="normal"
              href="mailto: Kru.thamakapunsiriwittaya@gmail.com"
              textAlign={{ base: "center", md: "left" }}
            >
              Kru.thamakapunsiriwittaya@gmail.com
            </Text>
          </VStack>
          <VStack>
            <HStack alignItems={{ base: "center", md: "flex-start" }}>
              <Text textAlign={{ base: "center", md: "left" }}>
                เบอร์โทรศัพท์:
              </Text>
              <Text
                as="a"
                fontStyle="normal"
                href="tel:034510671"
                textAlign={{ base: "center", md: "left" }}
              >
                034-510671
              </Text>
            </HStack>
            <HStack alignItems={{ base: "center", md: "flex-start" }}>
              <Text textAlign={{ base: "center", md: "left" }}>
                เบอร์โทรสาร:
              </Text>
              <Text
                as="a"
                fontStyle="normal"
                href="tel:034510672"
                textAlign={{ base: "center", md: "left" }}
              >
                034-510672
              </Text>
            </HStack>
          </VStack>
        </VStack>
        <VStack
          alignItems="flex-start"
          flexDirection="row"
          gap={4}
          justifyContent={{
            base: "center",
            md: "flex-start",
            lg: "center",
          }}
        >
          <ChakraLink href="https://web.facebook.com/tmpschool" isExternal>
            <Icon as={FaFacebook} boxSize={8} />
          </ChakraLink>
          <ChakraLink href="tel:034510671" isExternal>
            <Icon as={FaPhone} boxSize={8} />
          </ChakraLink>
        </VStack>
      </Container>
      <Divider />
      <Flex
        alignItems="center"
        justifyContent="center"
        backgroundColor="brand.primary"
        paddingY="4"
      >
        <Text color="white">
          ลิขสิทธิ์ © 2567 โรงเรียนท่ามะกาปุญสิริวิทยา สงวนลิขสิทธิ์
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;
