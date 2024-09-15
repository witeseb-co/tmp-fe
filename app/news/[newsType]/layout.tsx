"use client";
import { Container } from "@chakra-ui/react";
import { HeadingUnderline } from "@/components";
import { navbarLinks } from "@/components/Layout/constants";
import { usePathname } from "next/navigation";

export default function PersonnelInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentSubMenuInfo = navbarLinks
    ?.find((menu) => menu.slug === "news")
    ?.subMenus?.find((item) => item?.link === pathname);

  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 12 }}
      paddingX={{ base: 4, md: 6 }}
    >
      <HeadingUnderline
        as="h2"
        textAlign="center"
        fontWeight="normal"
        marginX="auto"
        marginBottom={12}
      >
        {currentSubMenuInfo?.label}
      </HeadingUnderline>

      {children}
    </Container>
  );
}
