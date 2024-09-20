import {
  Text,
  Card,
  CardBody,
  Container,
  SimpleGrid,
  Box,
} from "@chakra-ui/react";
import { fonts } from "@/app/fonts";
import { HeadingUnderline } from "@/components";

export const visions = [
  {
    description:
      "ส่งเสริมให้นักเรียนมีคุณธรรม จริยธรรม และมีคุณลักษณะอันพึงประสงค์",
  },
  {
    description: "ส่งเสริมและสนับสนุนให้นักเรียนมีทักษะในการประกอบอาชีพ",
  },
  {
    description:
      "ส่งเสริม สนับสนุนให้ครูสร้างและพัฒนางานวิจัย และ นวัตกรรม ที่สามารถนำไปใช้ประโยชน์ในกระบวนการจัดการเรียนการสอน",
  },
  {
    description:
      "ส่งเสริมหลักสูตรและกระบวนการจัดการเรียนรู้โดยน้อมนำแนวพระราชดำริและหลักปรัชญาของเศรษฐกิจพอเพียง",
  },
  {
    description:
      "ส่งเสริมให้นักเรียนมีความรู้และทักษะที่จำเป็นตามหลักสูตรมาตรฐานสากล",
  },
  {
    description: "ส่งเสริมกระบวนการบริหารจัดการสถานศึกษาด้วยระบบคุณภาพ",
  },
];

const Section3 = () => {
  return (
    <Box>
      <Container
        maxWidth="container.xl"
        paddingY={{ base: 10, lg: 20 }}
        paddingX={{ base: 4, md: 6 }}
      >
        <HeadingUnderline as="h2" fontWeight="normal" marginX="auto">
          พันธกิจของโรงเรียน
        </HeadingUnderline>
        <SimpleGrid
          columns={{ base: 1, lg: 3 }}
          gap={{ base: 2, md: 4 }}
          marginTop={12}
        >
          {visions?.map((vision, index) => {
            return <CardComponent key={index} {...vision} />;
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default Section3;

type CardProps = (typeof visions)[number];

export const CardComponent = ({ description }: CardProps) => {
  return (
    <Card padding={{ base: 6, lg: 10 }} shadow="xl" borderRadius="full">
      <CardBody
        display="flex"
        justifyContent="center"
        padding={0}
        alignItems="center"
      >
        <Text
          textAlign="center"
          color="gray.600"
          className={fonts?.kanit?.className}
        >
          {description}
        </Text>
      </CardBody>
    </Card>
  );
};
