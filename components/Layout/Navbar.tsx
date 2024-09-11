import {
  Flex,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
  Link,
  Text,
} from "@chakra-ui/react";
import { navbarLinks } from "./constants";
import { MENU_SLUG } from "./constants";
import { useIsLessThanTablet } from "@/libs/hooks";
import { MouseHoverHandler, WrapperCondition } from "@/components";
import { fonts } from "@/app/fonts";
import { FaChevronDown, FaChevronRight } from "react-icons/fa6";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  callback?: () => void;
};

const Navbar = ({ callback }: Props) => {
  const isLessThanTablet = useIsLessThanTablet();
  const pathname = usePathname();
  console.log(pathname);
  return (
    <Flex
      as="nav"
      {...(isLessThanTablet && {
        height: "full",
      })}
    >
      <Flex
        as="ul"
        listStyleType="none"
        // gap={{ base: "2", md: "4", xl: "8" }}
        // {...(isLessThanTablet && {
        //   flexDirection: "column",
        //   margin: "auto",
        // })}
      >
        {navbarLinks?.map((navbar) => {
          const isActive =
            pathname !== "/"
              ? pathname?.includes(navbar?.slug as string) &&
                navbar.slug !== "home"
              : navbar.slug === "home";
          // const isActive = true;
          // const afterAttr = {
          //   content: '" "',
          //   transition: "all 250ms ease-in-out",
          //   transformOrigin: "center",
          //   position: "absolute",
          //   width: isActive ? "100%" : "0",
          //   height: "full",
          //   bottom: 0,
          //   left: 0,
          //   zIndex: -1,
          //   backgroundColor: "brand.primary",
          //   ...(isLessThanTablet && {
          //     height: "2px",
          //     width: isActive ? "95%" : "0",
          //   }),
          // };

          return (
            <Flex
              key={navbar.label}
              as="li"
              alignItems="center"
              position="relative"
              className={fonts?.kanit?.className}
              // {...(isLessThanTablet && {
              //   margin: "auto",
              //   paddingY: 2,
              // })}
              // transition="all 250ms ease-in-out"
              // _hover={{
              //   backgroundColor: "brand.primary",
              // }}
              // color={isActive ? "white" : "gray.600"}
              // _after={afterAttr}
            >
              <MouseHoverHandler
                display="flex"
                width="full"
                height="full"
                render={({ isHover: isHoverMenu }) => {
                  return (
                    <Menu isOpen={isHoverMenu} gutter={1}>
                      <Link href={navbar?.link} as={NextLink}>
                        <MenuButton
                          paddingX="4"
                          transition="all 250ms ease-in-out"
                          color="gray.600"
                          height="full"
                          {...((isActive || isHoverMenu) && {
                            color: "white",
                            backgroundColor: "brand.primary",
                          })}
                        >
                          <Flex flexDirection="row" gap={3} alignItems="center">
                            {navbar.label}

                            {navbar?.subMenus?.length && (
                              <Icon as={FaChevronDown} boxSize={3} />
                            )}
                          </Flex>
                        </MenuButton>
                      </Link>

                      {navbar?.subMenus?.length && (
                        <MenuList padding={0} borderRadius={0} color="gray.600">
                          {navbar?.subMenus?.map((subMenu) => {
                            return (
                              <MouseHoverHandler
                                key={subMenu.slug}
                                style={{ width: "100%" }}
                                position="relative"
                                width="full"
                                padding={0}
                                render={({ isHover }) => {
                                  const isActiveSub = pathname?.includes(
                                    subMenu?.link as string
                                  );

                                  return (
                                    <MenuItem position="relative" padding={0}>
                                      <Menu
                                        isOpen={isHover}
                                        placement="end-end"
                                        gutter={1}
                                      >
                                        <Link
                                          href={subMenu?.link}
                                          as={NextLink}
                                          width="full"
                                        >
                                          <MenuButton
                                            width="full"
                                            padding={4}
                                            height="full"
                                            {...((isActiveSub || isHover) && {
                                              color: "white",
                                              backgroundColor: "brand.primary",
                                            })}
                                          >
                                            <Flex
                                              flexDirection="row"
                                              gap={2}
                                              alignItems="center"
                                              justifyContent="space-between"
                                              width="full"
                                            >
                                              {subMenu.label}

                                              {subMenu?.subSubMenus?.length && (
                                                <Icon
                                                  as={FaChevronRight}
                                                  boxSize={3}
                                                />
                                              )}
                                            </Flex>
                                          </MenuButton>
                                        </Link>

                                        {subMenu?.subSubMenus?.length && (
                                          <MenuList
                                            color="gray.600"
                                            padding={0}
                                            overflow="hidden"
                                            borderRadius={0}
                                          >
                                            {subMenu?.subSubMenus?.map(
                                              (subSubMenu) => {
                                                const isActiveSubSub =
                                                  pathname === subSubMenu?.link;

                                                return (
                                                  <Link
                                                    key={subSubMenu.slug}
                                                    href={subSubMenu?.link}
                                                    as={NextLink}
                                                    width="full"
                                                    textDecoration="none"
                                                  >
                                                    <MenuItem
                                                      _hover={{
                                                        backgroundColor:
                                                          "brand.primary",
                                                        color: "white",
                                                      }}
                                                      {...(isActiveSubSub && {
                                                        color: "white",
                                                        backgroundColor:
                                                          "brand.primary",
                                                      })}
                                                      padding={4}
                                                      textDecoration="none"
                                                    >
                                                      <Text textDecoration="none">
                                                        {subSubMenu.label}
                                                      </Text>
                                                    </MenuItem>
                                                  </Link>
                                                );
                                              }
                                            )}
                                          </MenuList>
                                        )}
                                      </Menu>
                                    </MenuItem>
                                  );
                                }}
                              />
                            );
                          })}
                        </MenuList>
                      )}
                    </Menu>
                  );
                }}
              />
            </Flex>
          );
        })}
      </Flex>
    </Flex>
  );
};

export default Navbar;
