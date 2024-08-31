import { Box, Flex, Container } from "@chakra-ui/react";
import type { PropsWithChildren } from "react";
import Link from "next/link";
import Image from "next/image";
import { MENU_SLUG } from "./constants";
import Navbar from "./Navbar";
import NavbarMobile from "./NavbarMobile";
import Footer from "./Footer";
import { useIsLessThanTablet } from "@/libs/hooks";

type Props = {
  activeTab: keyof typeof MENU_SLUG;
};

const MainLayout = ({ activeTab, children }: PropsWithChildren<Props>) => {
  const isLessThanTablet = useIsLessThanTablet();
  return (
    <>
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={10}
        backgroundColor="white"
        boxShadow="lg"
      >
        <Container
          display="flex"
          maxWidth="container.xl"
          as="header"
          paddingX={4}
          paddingY={2}
          justifyContent="space-between"
        >
          <Link href="/">
            <Image
              src="http://www.tmv.ac.th/images/Web_System/logo/tmv.png"
              alt="logo"
              width={isLessThanTablet ? 40 : 60}
              height={isLessThanTablet ? 40 : 60}
              priority
              quality={100}
            />
          </Link>
          {isLessThanTablet ? (
            <NavbarMobile activeTab={activeTab} />
          ) : (
            <Navbar activeTab={activeTab} />
          )}
        </Container>
      </Box>
      <Box as="main" marginTop={isLessThanTablet ? "56px" : "76px"}>
        {children}
      </Box>
      <Footer />
    </>
  );
};

export default MainLayout;
