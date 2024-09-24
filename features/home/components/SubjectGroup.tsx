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
import { FaBook } from "react-icons/fa6";
import { fonts } from "@/app/fonts";
import { useIsLessThanTablet } from "@/libs/hooks";

const groups = [
  {
    label: "วิทยาศาสตร์และเทคโนโลยี",
  },
  {
    label: "คณิตศาสตร์",
  },
  {
    label: "ภาษาไทย",
  },
  {
    label: "ภาษาต่างประเทศ",
  },
  {
    label: "สังคมศึกษา ศาสนา และวัฒนธรรม",
  },
  {
    label: "การงานอาชีพ",
  },
  {
    label: "ศิลปะ",
  },
  {
    label: "สุขศึกษา พละศึกษา",
  },
  {
    label: "แนะแนว",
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
              <Box
                key={group?.label}
                height="full"
                borderRadius="sm"
                overflow="hidden"
              >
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
                  <Icon as={FaBook} boxSize={12} color="#1877F2"></Icon>
                  <Flex flexDirection="column" flex={1}>
                    <Text className={fonts?.kanit?.className} fontSize="small">
                      กลุ่มสาระการเรียนรู้
                    </Text>
                    <Text
                      fontWeight="bold"
                      fontSize="xl"
                      className={fonts?.kanit?.className}
                    >
                      {group?.label}
                    </Text>
                    <Text className={fonts?.kanit?.className}>
                      Facebook Official Page
                    </Text>
                  </Flex>
                </Flex>
              </Box>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
};
