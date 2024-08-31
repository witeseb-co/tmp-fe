import {
  SimpleGrid,
  Flex,
  Text,
  VStack,
  Container,
  Box,
  Icon,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { navbarLinks } from "./constants";
import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <Box as="footer" backgroundColor="brand.secondary">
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
            {`บริษัท ยูไลฟ์ คอร์ปอเรชั่น จำกัด
						184/118 ฟอรั่ม ทาวเวอร์ 
						ถนนรัชดาภิเษก แขวงห้วยขวาง 
						เขตห้วยขวาง กรุงเทพมหานคร
						10310`}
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
        >
          <VStack alignItems={{ base: "center", md: "flex-start" }}>
            <Text textAlign={{ base: "center", md: "left" }}>EMAIL</Text>
            <Text
              as="a"
              fontStyle="normal"
              href="mailto: ulife.corporation.centre@gmail.com"
              textAlign={{ base: "center", md: "left" }}
            >
              ulife.corporation.centre@gmail.com
            </Text>
          </VStack>
          <VStack alignItems={{ base: "center", md: "flex-start" }}>
            <Text textAlign={{ base: "center", md: "left" }}>
              เบอร์โทรศัพท์
            </Text>
            <Text
              as="a"
              fontStyle="normal"
              href="tel:023556295"
              textAlign={{ base: "center", md: "left" }}
            >
              02-3556295
            </Text>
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
          <ChakraLink href="https://www.facebook.com" isExternal>
            <Icon as={FaFacebook} boxSize={8} />
          </ChakraLink>
          <ChakraLink href="https://www.instagram.com/" isExternal>
            <Icon as={FaInstagram} boxSize={8} />
          </ChakraLink>
        </VStack>
      </Container>
      <Flex
        alignItems="center"
        justifyContent="center"
        backgroundColor="brand.primary"
        paddingY="4"
      >
        <Text color="white">
          Copyright © 2023 ulife.com All Rights Reserved.
        </Text>
      </Flex>
    </Box>
  );
};

export default Footer;
