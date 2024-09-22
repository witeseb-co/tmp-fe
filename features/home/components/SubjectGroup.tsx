import {
  Container,
  Box,
  SimpleGrid,
  Flex,
  Icon,
  Text,
  useBreakpointValue,
  Link,
} from "@chakra-ui/react";
import { HeadingUnderline, MouseHoverHandler } from "@/components";
import { FaFacebook } from "react-icons/fa6";
import { fonts } from "@/app/fonts";
import NextLink from "next/link";
import { useIsLessThanTablet } from "@/libs/hooks";

const groups = [
  {
    label: "วิทยาศาสตร์และเทคโนโลยี",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "คณิตศาสตร์",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "ภาษาไทย",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "ภาษาต่างประเทศ",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "สังคมศึกษา ศาสนา และวัฒนธรรม",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "การงานอาชีพ",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "ศิลปะ",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "สุขศึกษา พละศึกษา",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
  {
    label: "แนะแนว",
    link: "https://www.facebook.com/TMV.Thaiofficial",
  },
];
export const SubjectGroup = () => {
  const isLessThanTablet = useIsLessThanTablet();

  return (
    <Box backgroundColor="brand.background">
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 10, lg: 20 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <HeadingUnderline
          as="h2"
          textAlign="center"
          fontWeight="normal"
          marginX="auto"
        >
          กลุ่มสาระการเรียนรู้
        </HeadingUnderline>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} marginTop={8} gap={3}>
          {groups?.map((group) => {
            return (
              <Link
                href={group?.link}
                key={group?.label}
                isExternal
                _hover={{ textDecoration: "none" }}
                height="full"
                borderRadius="sm"
                overflow="hidden"
                as={NextLink}
              >
                <MouseHoverHandler
                  height="full"
                  render={({ isHover }) => {
                    return (
                      <Flex
                        backgroundColor="white"
                        paddingX={8}
                        paddingY={6}
                        gap={8}
                        justifyContent="space-between"
                        alignItems="center"
                        _hover={{ filter: "grayscale(60%)" }}
                        height="full"
                      >
                        <Icon
                          as={FaFacebook}
                          boxSize={12}
                          color="#1877F2"
                        ></Icon>
                        <Flex flexDirection="column" flex={1}>
                          <Text
                            className={fonts?.kanit?.className}
                            fontSize="small"
                          >
                            กลุ่มสาระการเรียนรู้
                          </Text>
                          <Text
                            fontWeight="bold"
                            fontSize="xl"
                            className={fonts?.kanit?.className}
                            textDecoration={isHover ? "underline" : "none"}
                          >
                            {group?.label}
                          </Text>
                          <Text className={fonts?.kanit?.className}>
                            Facebook Official Page
                          </Text>
                        </Flex>
                      </Flex>
                    );
                  }}
                />
              </Link>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
};
