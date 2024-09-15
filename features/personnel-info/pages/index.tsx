"use client";

import { Flex, SimpleGrid, AspectRatio } from "@chakra-ui/react";
import { personnels } from "../constants";
import Image from "next/image";

type PersonnelGroup = keyof typeof personnels;

const Page = ({ params }: { params: { group: PersonnelGroup } }) => {
  const groupsInfo = personnels[params?.group];
  // const pathname = useRouter();
  // const params = new URLSearchParams(searchParams.toString());

  // const currentSubsubMenuInfo = [
  //   ...(navbarLinks
  //     ?.find((menu) => menu.slug === "personnel-info")
  //     ?.subMenus?.find(
  //       (subMenu) => subMenu.slug === "personnel-info_subject-group"
  //     )?.subSubMenus as any),
  //   ...(navbarLinks
  //     ?.find((menu) => menu.slug === "personnel-info")
  //     ?.subMenus?.filter((item) =>
  //       ["personnel-info_employee", "personnel-info_officer"]?.includes(
  //         item?.slug
  //       )
  //     ) as any),
  // ]?.find((item) => item?.link === pathname);
  return (
    <>
      <Flex gap={8} alignItems={"center"} justifyContent="center">
        {groupsInfo?.map((info) => {
          return (
            <AspectRatio
              key={info}
              h={"500px"}
              w="400px"
              maxW="100%"
              ratio={1076 / 1522}
              boxShadow="dark-lg"
              rounded="md"
              overflow="hidden"
            >
              <Image
                src={`/images/personnel-info/subject-group/${params?.group}/${info}`}
                alt={`บุคคลากร ${params?.group}`}
                fill
                style={{ objectFit: "cover" }}
              />
            </AspectRatio>
          );
        })}
      </Flex>
    </>
  );
};

export default Page;
