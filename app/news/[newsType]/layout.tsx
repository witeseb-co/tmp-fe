"use client";
import { Container } from "@chakra-ui/react";

export default function PersonnelInfoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container
      maxWidth="container.xl"
      paddingY={{ base: 10, lg: 12 }}
      paddingX={{ base: 4, md: 6 }}
    >
      {children}
    </Container>
  );
}
