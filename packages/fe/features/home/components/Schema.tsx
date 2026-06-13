import { Container, Box, SimpleGrid, Divider, Link } from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import { CardComponent } from "@/features/schoolInfo/history/components/Section3";
import { useIsLessThanTablet } from "@/libs/hooks";
import { useBreakpointValue } from "@chakra-ui/react";

export const Schema = () => {
  const isLessThanTablet = useIsLessThanTablet();

  return (
    <Box>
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
          marginBottom={8}
        >
          โครงสร้างบริหาร
        </HeadingUnderline>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={4}>
          {[
            { label: "ฝ่ายวิชาการ", link: "" },
            { label: "ฝ่ายบุคคล", link: "" },
            { label: "ฝ่ายงบประมาณ", link: "" },
            { label: "ฝ่ายบริหารทั่วไป", link: "" },
            { label: "ฝ่ายกิจการนักเรียน", link: "" },
            {
              label: "งานนโยบายและแผน",
              link: "https://sites.google.com/view/antmp/%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B9%81%E0%B8%A3%E0%B8%81?authuser=0",
            },
          ]?.map((item) => {
            if (item.link) {
              return (
                <Link key={item.label} href={item.link} isExternal>
                  <CardComponent description={item.label} />
                </Link>
              );
            }
            return <CardComponent key={item.label} description={item.label} />;
          })}
        </SimpleGrid>
      </Container>
      <Container maxWidth="container.sm">
        <Divider padding={0} />
      </Container>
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
          marginBottom={8}
        >
          บริการของโรงเรียน
        </HeadingUnderline>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={4}>
          {[
            { label: "สลิปเงินเดือน", link: "https://sesaok.org/slip/" },
            {
              label: "MY OFFICE",
              link: "https://sesaok.org/myoffice_2567/",
            },
            {
              label: "Anywhere Anytime",
              link: "https://sites.google.com/view/thamakapunsiriwittaya/",
            },
            {
              label: "PISA",
              link: "https://sites.google.com/view/pisatmpschool/home",
            },
            { label: "สพม.กาญจนบุรี", link: "http://www.sesaok.go.th/" },
            {
              label: "งานแผนงาน",
              link: "https://drive.google.com/drive/folders/1YxeRysZhVRxeOxQ2JNIjFa679vSpVZ59?usp=sharing",
            },
            { label: "หลักสูตร", link: "" },
            {
              label: "ITA",
              link: "https://sites.google.com/view/tmpita?usp=sharing",
            },
          ]?.map((item) => {
            return (
              <Link key={item.label} href={item.link} isExternal>
                <CardComponent description={item.label} />
              </Link>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
};
