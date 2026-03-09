import { Box, Container, Flex, HStack, VStack, Text, Button, Image, chakra } from "@chakra-ui/react";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { Search, User, ShoppingBag, Trash2 } from "lucide-react";
import { useUIStore } from "@stores/ui.store";
import { useCartStore } from "@stores/cart.store";
import { useState } from "react";

const ChakraRouterLink = chakra(RouterLink);

export const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { openSearch, openLogin, headerVariant } = useUIStore();
    const items = useCartStore((s) => s.items);
    const cartCount = items.reduce((sum, it) => sum + it.qty, 0);
    const [isCartHovered, setIsCartHovered] = useState(false);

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
            boxShadow="none"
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
                        <Box
                            as="button"
                            transition="all 0.2s"
                            _hover={{ color: isDark ? "gray.500" : "white", transform: "scale(1.1)" }}
                            display="flex"
                            cursor="pointer"
                            alignItems="center"
                            onClick={openSearch}
                        >
                            <Search size={18} strokeWidth={2.5} />
                        </Box>
                        <Box
                            as="button"
                            transition="all 0.2s"
                            _hover={{ color: isDark ? "gray.500" : "white", transform: "scale(1.1)" }}
                            display="flex"
                            cursor="pointer"
                            alignItems="center"
                            onClick={openLogin}
                        >
                            <User size={18} strokeWidth={2.5} />
                        </Box>
                        <Box
                            position="relative"
                            display="flex"
                            alignItems="center"
                            h="full"
                            py="4" // added padding to create a hover bridge to the dropdown
                            onMouseEnter={() => setIsCartHovered(true)}
                            onMouseLeave={() => setIsCartHovered(false)}
                        >
                            <Box
                                as="button"
                                transition="all 0.2s"
                                _hover={{ color: isDark ? "gray.500" : "white", transform: "scale(1.1)" }}
                                display="flex"
                                cursor="pointer"
                                alignItems="center"
                                onClick={() => navigate("/cart")}
                            >
                                <ShoppingBag size={18} strokeWidth={2.5} />
                                {cartCount > 0 && (
                                    <Box
                                        position="absolute"
                                        top="10px"
                                        right="-8px"
                                        bg="#633af3"
                                        color="white"
                                        borderRadius="full"
                                        fontSize="10px"
                                        fontWeight="800"
                                        lineHeight="1"
                                        minW="18px"
                                        h="18px"
                                        display="flex"
                                        alignItems="center"
                                        justifyContent="center"
                                        px="1"
                                    >
                                        {cartCount}
                                    </Box>
                                )}
                            </Box>

                            {/* Dropdown Cart Preview */}
                            <Box
                                position="absolute"
                                top="100%"
                                right="0"
                                w="320px"
                                bg="#2b313a"
                                borderRadius="4px"
                                boxShadow="xl"
                                opacity={isCartHovered ? 1 : 0}
                                visibility={isCartHovered ? "visible" : "hidden"}
                                transform={isCartHovered ? "translateY(0)" : "translateY(10px)"}
                                transition="all 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                                zIndex="50"
                                p="6"
                                cursor="default"
                            >
                                {items.length === 0 ? (
                                    <Text color="white" fontSize="14px" textAlign="center">No products in the cart.</Text>
                                ) : (
                                    <>
                                        <VStack align="stretch" gap="4" mb="4" maxH="300px" overflowY="auto">
                                            {items.map((it) => (
                                                <HStack key={it.id} gap="4" align="flex-start" justify="space-between">
                                                    <HStack gap="4">
                                                        <Box bg="#f6f7f9" borderRadius="4px" p="2" w="60px" h="60px">
                                                            <Image src={it.image} alt={it.name} w="full" h="full" objectFit="contain" />
                                                        </Box>
                                                        <VStack align="flex-start" gap="1">
                                                            <Text fontSize="14px" fontWeight="600" color="#633af3">{it.name}</Text>
                                                            <Text fontSize="13px" fontWeight="700" color="white">
                                                                {it.qty} × ${it.price.toFixed(2)}
                                                            </Text>
                                                        </VStack>
                                                    </HStack>
                                                    <Box as="button" onClick={() => useCartStore.getState().removeItem(it.id)} color="white" _hover={{ opacity: 0.7 }} pt="1">
                                                        <Trash2 size={16} strokeWidth={2.5} />
                                                    </Box>
                                                </HStack>
                                            ))}
                                        </VStack>

                                        <Box borderTop="1px dashed rgba(255,255,255,0.1)" pt="4" mb="6">
                                            <HStack justify="space-between">
                                                <Text fontSize="14px" fontWeight="800" color="white" textTransform="uppercase">Subtotal:</Text>
                                                <Text fontSize="15px" fontWeight="800" color="white">
                                                    ${items.reduce((sum, it) => sum + (it.price || 0) * it.qty, 0).toFixed(2)}
                                                </Text>
                                            </HStack>
                                        </Box>

                                        <HStack gap="3">
                                            <Button
                                                flex="1"
                                                h="45px"
                                                bg="#f6f7f9"
                                                color="black"
                                                fontSize="12px"
                                                fontWeight="700"
                                                borderRadius="8px"
                                                onClick={() => navigate("/cart")}
                                                _hover={{ bg: "white" }}
                                            >
                                                VIEW CART
                                            </Button>
                                            <Button
                                                flex="1"
                                                h="45px"
                                                bg="#f6f7f9"
                                                color="black"
                                                fontSize="12px"
                                                fontWeight="700"
                                                borderRadius="8px"
                                                onClick={() => navigate("/checkout")}
                                                _hover={{ bg: "white" }}
                                            >
                                                CHECKOUT
                                            </Button>
                                        </HStack>
                                    </>
                                )}
                            </Box>
                        </Box>
                    </HStack>
                </Flex>
            </Container>
        </Box>
    );
};
