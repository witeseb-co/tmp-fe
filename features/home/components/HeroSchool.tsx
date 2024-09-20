import { Container, Text, Box } from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";

export const HeroSchool = () => {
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
          โรงเรียนท่ามะกาปุญสิริวิทยา
        </HeadingUnderline>

        <Text textAlign={"center"} marginTop={8} color="gray.600">
          โรงเรียนท่ามะกาปุญสิริวิทยา เป็นโรงเรียนมัธยมศึกษาระดับตำบล
          เปิดสอนตั้งแต่ระดับชั้นมัธยมศึกษาปีที่ 1 – 6 จำนวน 8 ห้องเรียน
          สังกัดสำนักงานเขตพื้นที่การศึกษามัธยมศึกษา กาญจนบุรี
          สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน กระทรวงศึกษาธิการ โดยมี
          ดร.ดิฐารัตน์ ลีวรางกุล เป็นผู้อำนวยการโรงเรียนคนปัจจุบัน
        </Text>
      </Container>
    </Box>
  );
};
