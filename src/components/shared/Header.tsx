import { Box, Container, Flex, HStack, Image, chakra } from "@chakra-ui/react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag } from "lucide-react";
import { useUIStore } from "@stores/ui.store";

const ChakraRouterLink = chakra(RouterLink);

export const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { openSearch, openLogin, headerVariant } = useUIStore();

    const isDark = headerVariant === "dark";

    return (
        <Box
            as="header"
            position="absolute"
            top="0"
            w="full"
            zIndex="20"
            pt="10"
            bg={isDark ? "white" : "transparent"}
            boxShadow={isDark ? "0 2px 10px rgba(0,0,0,0.05)" : "none"}
        >
            <Container maxW="1200px">
                <Flex align="center" justify="space-between">
                    {/* Logo */}
                    <ChakraRouterLink to="/" _hover={{ textDecoration: "none" }}>
                        <Image
                            src="/images/logo-light.svg"
                            alt="Gadgets Logo"
                            h="28px"
                            w="auto"
                            filter={isDark ? "invert(1)" : "none"}
                        />
                    </ChakraRouterLink>

                    {/* Nav */}
                    <HStack gap="10" display={{ base: "none", md: "flex" }}>
                        {[
                            { name: "Home", path: "/" },
                            { name: "Products", path: "/products" },
                            { name: "About Us", path: "/about" },
                            { name: "Blog", path: "/blog" },
                            { name: "Contact Us", path: "/contact" },
                        ].map((item) => (
                            <ChakraRouterLink
                                key={item.name}
                                to={item.path}
                                color={isDark ? "black" : "white"}
                                fontSize="12px"
                                fontWeight="600"
                                textTransform="uppercase"
                                letterSpacing="0.1em"
                                opacity={location.pathname === item.path ? 1 : 0.6}
                                _hover={{ opacity: 1, textDecoration: "none" }}
                            >
                                {item.name}
                            </ChakraRouterLink>
                        ))}
                    </HStack>

                    {/* Icons */}
                    <HStack gap="6" color={isDark ? "black" : "rgba(255,255,255,0.5)"}>
                        {[
                            { icon: Search, action: openSearch },
                            { icon: User, action: openLogin },
                            {
                                icon: ShoppingBag,
                                action: () => navigate("/cart")
                            }
                        ].map((item, index) => (
                            <Box
                                key={index}
                                as="button"
                                transition="all 0.2s"
                                _hover={{ color: isDark ? "gray.500" : "white", transform: "scale(1.1)" }}
                                display="flex"
                                cursor="pointer"
                                alignItems="center"
                                onClick={item.action}
                            >
                                <item.icon size={18} strokeWidth={2.5} />
                            </Box>
                        ))}
                    </HStack>
                </Flex>
            </Container>
        </Box>
    );
};
