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

const Section2 = () => {
  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 16 }}
      paddingX={{ base: 4, md: 6 }}
    >
      <VStack alignItems="flex-start">
        <HeadingUnderline
          as="h2"
          textAlign="left"
          fontWeight="normal"
          margin={{ base: "auto", md: "0" }}
        >
          โรงเรียนท่ามะกาปุญสิริวิทยา
        </HeadingUnderline>
        <Text whiteSpace="pre-line" color="gray.600" as="p">
          {`
            โรงเรียนท่ามะกาปุญสิริวิทยา เป็นโรงเรียนมัธยมศึกษาระดับตำบลที่ตั้งขึ้นโดย นางสาวสมใจ ปุญสิริ ได้บริจาคที่ดินจำนวน 35 ไร่ 1 งาน 96 ตารางวา ให้แก่กระทรวงศึกษาธิการ วันที่ 12 กุมภาพันธ์ พ.ศ. 2522 และทางกระทรวงศึกษาธิการได้ประกาศจัดตั้งให้เป็นโรงเรียนประจำตำบลเขาสามสิบหาบ โดยครั้งแรกเปิดรับนักเรียนจำนวน 2 ห้องเรียน และอาศัยเรียนในอาคารเรียนชั่วคราวที่ประชาชนตำบล เขาสามสิบหาบ ตำบลหวายเหนียวช่วยกันสร้างขึ้นจำนวน 4 ห้องเรียน พร้อมครุภัณฑ์และอุปกรณ์            ในปัจจุบันปรับเปลี่ยนเป็นอาคาร 3 ชั้น เปิดสอนตั้งแต่ระดับชั้นมัธยมศึกษาปีที่ 1 – 6 จำนวน 8 ห้องเรียน สังกัดสำนักงานเขตพื้นที่การศึกษามัธยมศึกษา กาญจนบุรี สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน กระทรวงศึกษาธิการ โดยมี ดร.ดิฐารัตน์ ลีวรางกุล เป็นผู้อำนวยการโรงเรียนคนปัจจุบัน
          `}
        </Text>
      </VStack>
    </Container>
  );
};

export default Section2;
