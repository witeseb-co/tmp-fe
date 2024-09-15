import {
  Box,
  Heading,
  Grid,
  Icon,
  VStack,
  Text,
  Link as ChakraLink,
} from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import { FaEnvelope, FaPhone, FaMapPin, FaFacebook } from "react-icons/fa6";

const Address = () => {
  return (
    <Box>
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginBottom={12}
        marginX={{ base: "auto", md: "0" }}
      >
        ติดต่อเรา
      </HeadingUnderline>
      <Heading as="h3" fontSize={{ base: "lg", md: "xl" }}>
        โรงเรียนท่ามะกาปุญสิริวิทยา
      </Heading>
      <Grid templateColumns="auto 1fr" marginTop={4} gap={4}>
        <Icon as={FaEnvelope} boxSize={5} />
        <VStack alignItems="flex-start" gap={1}>
          <Text fontWeight="bold">อีเมล</Text>
          <Text
            as="a"
            fontStyle="normal"
            href="mailto: Kru.thamakapunsiriwittaya@gmail.com"
            color="gray.600"
          >
            Kru.thamakapunsiriwittaya@gmail.com
          </Text>
        </VStack>
        <Icon as={FaPhone} boxSize={5} />
        <VStack alignItems="flex-start" gap={1}>
          <Text fontWeight="bold">เบอร์โทรศัพท์</Text>
          <Text as="a" fontStyle="normal" href="tel:034510671" color="gray.600">
            034-510671
          </Text>
        </VStack>
        <Icon as={FaPhone} boxSize={5} />
        <VStack alignItems="flex-start" gap={1}>
          <Text fontWeight="bold">เบอร์โทรสาร</Text>
          <Text as="a" fontStyle="normal" href="tel:034510672" color="gray.600">
            034-510672
          </Text>
        </VStack>

        <Icon as={FaMapPin} boxSize={5} />
        <VStack alignItems="flex-start" gap={1}>
          <Text fontWeight="bold">ที่อยู่</Text>
          <Text
            as="address"
            fontStyle="normal"
            whiteSpace="pre-line"
            color="gray.600"
          >
            {`โรงเรียนท่ามะกาปุญสิริวิทยา 65 หมู่ 5 ตำบลเขาสามสิบหาบ อำเภอท่ามะกา จังหวัดกาญจนบุรี 71120`}
          </Text>
        </VStack>

        <Icon as={FaFacebook} boxSize={8} />
        <VStack alignItems="flex-start" justifyContent="center">
          <ChakraLink
            href="https://web.facebook.com/tmpschool"
            isExternal
            textDecoration="underline"
            fontWeight="bold"
          >
            tmpschool
          </ChakraLink>
        </VStack>
      </Grid>
    </Box>
  );
};

export default Address;
