"use client";

import { Flex, SimpleGrid, AspectRatio } from "@chakra-ui/react";
import { personnels } from "../constants";
import Image from "next/image";

type PersonnelGroup = keyof typeof personnels;

const Page = ({ params }: { params: { group: PersonnelGroup } }) => {
  const groupsInfo = personnels[params?.group];

  return (
    <>
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3 }}
        gap={8}
        alignItems={"center"}
        justifyContent="center"
      >
        {groupsInfo?.map((info) => {
          return (
            <AspectRatio
              key={info}
              h={"500px"}
              width="full"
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
      </SimpleGrid>
    </>
  );
};

export default Page;
