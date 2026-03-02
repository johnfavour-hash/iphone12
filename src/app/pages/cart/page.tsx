import { Box, Container, Flex, Heading, Text, VStack, Button, chakra } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { Footer } from "@components/shared/Footer";
import { Bell } from "lucide-react";
import { useEffect } from "react";
import { useUIStore } from "@stores/ui.store";

const ChakraRouterLink = chakra(RouterLink);

const CartPage = () => {
    const { setHeaderVariant } = useUIStore();

    useEffect(() => {
        setHeaderVariant("dark");
        return () => setHeaderVariant("light");
    }, [setHeaderVariant]);

    return (
        <Box bg="white" minH="100vh" pt="32">
            {/* Title Section */}
            <Container maxW="1200px" py="16">
                <VStack align="flex-start" gap="10">
                    <Heading as="h1" fontSize="48px" fontWeight="800" color="black">
                        Cart
                    </Heading>

                    {/* Notification Box */}
                    <Flex
                        w="full"
                        bg="#f8f9fa"
                        p="6"
                        borderRadius="4px"
                        align="center"
                        gap="4"
                    >
                        <Box color="gray.500">
                            <Bell size={18} />
                        </Box>
                        <Text color="gray.500" fontSize="14px" fontWeight="500">
                            Your cart is currently empty.
                        </Text>
                    </Flex>

                    {/* Return to Shop Button */}
                    <ChakraRouterLink to="/products">
                        <Button
                            bg="#f1f3f5"
                            color="black"
                            px="8"
                            h="56px"
                            fontSize="11px"
                            fontWeight="800"
                            borderRadius="4px"
                            textTransform="uppercase"
                            letterSpacing="0.2em"
                            _hover={{ bg: "#e9ecef" }}
                            transition="all 0.2s"
                        >
                            Return to shop
                        </Button>
                    </ChakraRouterLink>
                </VStack>
            </Container>

            <Footer />
        </Box>
    );
};

export default CartPage;
