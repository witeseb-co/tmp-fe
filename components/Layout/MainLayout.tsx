import { Box, Container, Link } from "@chakra-ui/react";
import type { PropsWithChildren } from "react";
import Image from "next/image";
import { MENU_SLUG } from "./constants";
import Navbar from "./Navbar";
import NavbarMobile from "./NavbarMobile";
import Footer from "./Footer";
import { useIsLessThanTablet } from "@/libs/hooks";
import Logo from "@/public/images/logo.png";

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
          justifyContent="space-between"
        >
          <Link href="/" paddingY={2}>
            <Image
              src={Logo}
              alt="logo"
              height={isLessThanTablet ? 40 : 56}
              priority
              quality={99}
            />
          </Link>
          {isLessThanTablet ? (
            <NavbarMobile activeTab={activeTab} />
          ) : (
            <Navbar activeTab={activeTab} />
          )}
        </Container>
      </Box>
      <Box as="main">{children}</Box>
      <Footer />
    </>
  );
};

export default MainLayout;
