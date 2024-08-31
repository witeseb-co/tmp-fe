import {
  Flex,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuItemOption,
  MenuGroup,
  MenuOptionGroup,
  MenuDivider,
} from "@chakra-ui/react";
import { navbarLinks } from "./constants";
import { MENU_SLUG } from "./constants";
import { useIsLessThanTablet } from "@/libs/hooks";
import { MouseHoverHandler } from "@/components";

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
        gap={{ base: "2", md: "4", xl: "8" }}
        {...(isLessThanTablet && {
          flexDirection: "column",
          margin: "auto",
        })}
      >
        {navbarLinks?.map((link) => {
          return (
            <Flex
              key={link.label}
              as="li"
              alignItems="center"
              position="relative"
              paddingX="1"
              {...(isLessThanTablet && {
                margin: "auto",
                paddingY: 2,
              })}
              _after={{
                content: '" "',
                transition: "all 250ms ease-in-out",
                transformOrigin: "center",
                position: "absolute",
                width: activeTab === link.slug ? "100%" : "0",
                height: "5px",
                bottom: 0,
                backgroundColor: "brand.primary",
                ...(isLessThanTablet && {
                  height: "2px",
                  width: activeTab === link.slug ? "95%" : "0",
                }),
              }}
            >
              <MouseHoverHandler
                render={({ isHover: isHoverMenu }) => {
                  return (
                    <Menu isOpen={isHoverMenu}>
                      <MenuButton>{link.label}</MenuButton>
                      {link?.subMenus?.length && (
                        <MenuList>
                          {link?.subMenus?.map((subMenu) => {
                            return (
                              <MenuItem key={subMenu.slug}>
                                <MouseHoverHandler
                                  render={({ isHover }) => {
                                    return (
                                      <Menu
                                        isOpen={isHover}
                                        placement="end-end"
                                      >
                                        <MenuButton>{subMenu.label}</MenuButton>

                                        <MenuList>
                                          {subMenu?.subSubMenus?.map(
                                            (subSubMenu) => {
                                              return (
                                                <MenuItem key={subSubMenu.slug}>
                                                  {subSubMenu.label}
                                                </MenuItem>
                                              );
                                            }
                                          )}
                                        </MenuList>
                                      </Menu>
                                    );
                                  }}
                                />
                              </MenuItem>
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
