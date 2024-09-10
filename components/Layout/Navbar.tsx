import {
  Flex,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
} from "@chakra-ui/react";
import { navbarLinks } from "./constants";
import { MENU_SLUG } from "./constants";
import { useIsLessThanTablet } from "@/libs/hooks";
import { MouseHoverHandler } from "@/components";
import { fonts } from "@/app/fonts";
import { FaChevronDown, FaChevronRight } from "react-icons/fa6";

type Props = {
  activeTab: keyof typeof MENU_SLUG;
  callback?: () => void;
};

const Navbar = ({ activeTab, callback }: Props) => {
  const isLessThanTablet = useIsLessThanTablet();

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
        {navbarLinks?.map((link) => {
          const isActive = activeTab === link.slug;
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
              key={link.label}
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
                      <MenuButton
                        paddingX="4"
                        transition="all 250ms ease-in-out"
                        color="gray.600"
                        {...((isActive || isHoverMenu) && {
                          color: "white",
                          backgroundColor: "brand.primary",
                        })}
                      >
                        <Flex flexDirection="row" gap={3} alignItems="center">
                          {link.label}

                          {link?.subMenus?.length && (
                            <Icon as={FaChevronDown} boxSize={3} />
                          )}
                        </Flex>
                      </MenuButton>
                      {link?.subMenus?.length && (
                        <MenuList padding={0} borderRadius={0} color="gray.600">
                          {link?.subMenus?.map((subMenu) => {
                            return (
                              <MouseHoverHandler
                                key={subMenu.slug}
                                style={{ width: "100%" }}
                                position="relative"
                                width="full"
                                padding={0}
                                render={({ isHover }) => {
                                  return (
                                    <MenuItem position="relative" padding={0}>
                                      <Menu
                                        isOpen={isHover}
                                        placement="end-end"
                                        gutter={1}
                                      >
                                        <MenuButton
                                          width="full"
                                          padding={4}
                                          _hover={{
                                            backgroundColor: "brand.primary",
                                            color: "white",
                                          }}
                                        >
                                          <Flex
                                            flexDirection="row"
                                            gap={2}
                                            alignItems="center"
                                            justifyContent="space-between"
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

                                        {subMenu?.subSubMenus?.length && (
                                          <MenuList
                                            color="gray.600"
                                            padding={0}
                                            overflow="hidden"
                                            borderRadius={0}
                                          >
                                            {subMenu?.subSubMenus?.map(
                                              (subSubMenu) => {
                                                return (
                                                  <MenuItem
                                                    key={subSubMenu.slug}
                                                    _hover={{
                                                      backgroundColor:
                                                        "brand.primary",
                                                      color: "white",
                                                    }}
                                                    padding={4}
                                                  >
                                                    {subSubMenu.label}
                                                  </MenuItem>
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
