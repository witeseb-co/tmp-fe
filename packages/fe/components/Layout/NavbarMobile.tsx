import {
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  useDisclosure,
  Button,
  Icon,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Box,
  Link,
  Text,
} from "@chakra-ui/react";
import type { PropsWithChildren } from "react";
import { FaBars } from "react-icons/fa6";
import { navbarLinks } from "./constants";
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import { WrapperCondition } from "@/components";
import { BsArrowRightShort } from "react-icons/bs";
import { fonts } from "@/app/fonts";

type Props = PropsWithChildren<{}>;

const NavbarMobile = ({}: Props) => {
  const { isOpen, onOpen, onClose } = useDisclosure({ defaultIsOpen: false });
  return (
    <>
      <Button padding={0} marginY="auto" variant="ghost" onClick={onOpen}>
        <Icon as={FaBars} boxSize={5} />
      </Button>
      <Drawer isOpen={isOpen} onClose={onClose} size="full">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerBody padding={0}>
            <DrawerCloseButton />
            <NavbarComponent callback={onClose} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default NavbarMobile;

const NavbarComponent = ({ callback }: { callback: () => void }) => {
  const pathname = usePathname();

  return (
    <Accordion allowToggle className={fonts?.kanit?.className}>
      {navbarLinks?.map((navbar, navbarIndex) => {
        const isActive =
          pathname !== "/"
            ? pathname?.includes(navbar?.slug as string) &&
              navbar.slug !== "home"
            : navbar.slug === "home";

        return (
          <AccordionItem
            key={navbar?.slug}
            {...(navbarIndex === 0 && {
              paddingTop: 0,
              marginTop: 12,
            })}
          >
            <h2>
              <WrapperCondition
                wrapper={(children) =>
                  navbar?.subMenus?.length ? (
                    <> {children}</>
                  ) : (
                    <Link href={navbar?.link} as={NextLink} onClick={callback}>
                      {children}
                    </Link>
                  )
                }
              >
                <AccordionButton
                  {...(isActive && {
                    background: "brand.primary",
                    color: "white",
                  })}
                  _hover={{
                    background: "brand.primary",
                    color: "white",
                  }}
                >
                  <Box as="span" flex="1" textAlign="left">
                    {navbar?.label}
                  </Box>

                  {navbar?.subMenus?.length && <AccordionIcon />}
                </AccordionButton>
              </WrapperCondition>
            </h2>
            {navbar?.subMenus?.length && (
              <AccordionPanel py={0} paddingRight={0}>
                <Accordion allowToggle>
                  {navbar?.subMenus?.map((subNavbar, subNavbarIndex) => {
                    return (
                      <AccordionItem
                        key={subNavbar?.slug}
                        borderLeft="dashed 1px var(--chakra-colors-brand-primary)"
                        {...(subNavbarIndex === 0 && {
                          borderTop: "none",
                          paddingTop: 0,
                        })}
                        {...(subNavbarIndex ===
                          (navbar?.subMenus?.length || 0) - 1 && {
                          borderBottom: "none",
                          paddingTop: 0,
                        })}
                      >
                        <h2>
                          <WrapperCondition
                            wrapper={(children) =>
                              subNavbar?.subSubMenus?.length ? (
                                <> {children}</>
                              ) : (
                                <Link
                                  href={subNavbar?.link}
                                  as={NextLink}
                                  onClick={callback}
                                >
                                  {children}
                                </Link>
                              )
                            }
                          >
                            <AccordionButton paddingLeft={0}>
                              <Box
                                display="flex"
                                flex="1"
                                textAlign="left"
                                gap={4}
                                alignItems="center"
                              >
                                <Icon
                                  as={BsArrowRightShort}
                                  color="brand.primary"
                                />
                                <Text>{subNavbar?.label}</Text>
                              </Box>

                              {subNavbar?.subSubMenus?.length && (
                                <AccordionIcon />
                              )}
                            </AccordionButton>
                          </WrapperCondition>
                        </h2>
                        {subNavbar?.subSubMenus?.length && (
                          <AccordionPanel py={0}>
                            {subNavbar?.subSubMenus?.map(
                              (subSubNavbar, subSubNavbarIndex) => {
                                return (
                                  <AccordionItem
                                    key={subSubNavbar?.slug}
                                    borderLeft="dashed 1px var(--chakra-colors-brand-primary)"
                                    {...(subSubNavbarIndex === 0 && {
                                      borderTop: "none",
                                      paddingTop: 0,
                                    })}
                                    {...(subSubNavbarIndex ===
                                      (subNavbar?.subSubMenus?.length || 0) -
                                        1 && {
                                      borderBottom: "none",
                                      paddingTop: 0,
                                    })}
                                  >
                                    <h2>
                                      <Link
                                        href={subSubNavbar?.link}
                                        as={NextLink}
                                        onClick={callback}
                                      >
                                        <AccordionButton paddingLeft={0}>
                                          <Box
                                            flex="1"
                                            display="flex"
                                            textAlign="left"
                                            gap={4}
                                            alignItems="center"
                                          >
                                            <Icon
                                              as={BsArrowRightShort}
                                              color="brand.primary"
                                            />
                                            <Text>{subSubNavbar?.label}</Text>
                                          </Box>
                                        </AccordionButton>
                                      </Link>
                                    </h2>
                                  </AccordionItem>
                                );
                              }
                            )}
                          </AccordionPanel>
                        )}
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </AccordionPanel>
            )}
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};
