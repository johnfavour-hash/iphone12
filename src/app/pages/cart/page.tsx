import { Box, Container, Flex, Heading, Text, VStack, Button, chakra, HStack, Image, SimpleGrid, Input } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { Bell, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useUIStore } from "@stores/ui.store";
import { useCartStore } from "@stores/cart.store";

const ChakraRouterLink = chakra(RouterLink);

const CartPage = () => {
    const { setHeaderVariant } = useUIStore();
    const items = useCartStore((s) => s.items);
    const removeItem = useCartStore((s) => s.removeItem);
    const setQty = useCartStore((s) => s.setQty);
    const [pendingQty, setPendingQty] = useState<Record<string, number>>({});
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        setHeaderVariant("dark");
        return () => setHeaderVariant("light");
    }, [setHeaderVariant]);

    useEffect(() => {
        const initial: Record<string, number> = {};
        for (const it of items) initial[it.id] = it.qty;
        setPendingQty(initial);
    }, [items]);

    const subtotal = items.reduce((sum, it) => sum + (it.price || 0) * it.qty, 0);

    const handleUpdateCart = () => {
        setIsUpdating(true);
        setTimeout(() => {
            for (const it of items) {
                const q = pendingQty[it.id] ?? it.qty;
                setQty(it.id, q);
            }
            setIsUpdating(false);
        }, 1200);
    };

    return (
        <Box bg="white" minH="100vh" pt="32">
            <Container maxW="1200px" py="16">
                <VStack align="flex-start" gap="10" w="full">
                    <Heading as="h1" fontSize="48px" fontWeight="800" color="black">
                        Cart
                    </Heading>
                    {items.length === 0 ? (
                        <>
                            <Flex w="full" bg="#f8f9fa" p="6" borderRadius="4px" align="center" gap="4">
                                <Box color="gray.500">
                                    <Bell size={18} />
                                </Box>
                                <Text color="gray.500" fontSize="14px" fontWeight="500">
                                    Your cart is currently empty.
                                </Text>
                            </Flex>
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
                        </>
                    ) : (
                        <SimpleGrid columns={{ base: 1, lg: 12 }} gap="10" w="full">
                            {/* Items table */}
                            <VStack align="flex-start" gap="4" gridColumn={{ lg: "span 8" }} w="full">
                                {items.map((it) => {
                                    const displayQty = pendingQty[it.id] ?? it.qty;
                                    const lineTotal = (it.price || 0) * displayQty;
                                    return (
                                        <Flex
                                            key={it.id}
                                            w="full"
                                            border="1px solid"
                                            borderColor="gray.200"
                                            borderRadius="8px"
                                            p="4"
                                            align="center"
                                            justify="space-between"
                                            gap="4"
                                        >
                                            <HStack gap="4" minW="0">
                                                <Image src={it.image} alt={it.name} boxSize="60px" objectFit="contain" bg="#f6f7f9" borderRadius="8px" />
                                                <VStack align="flex-start" gap="1" minW="0">
                                                    <Text fontWeight="700" color="black">{it.name}</Text>
                                                    {it.price != null && (
                                                        <Text color="gray.600" fontSize="14px">${(it.price).toFixed(2)}</Text>
                                                    )}
                                                </VStack>
                                            </HStack>
                                            <HStack gap="4">
                                                <HStack border="1px solid" borderColor="gray.200" borderRadius="8px" px="3" h="40px">
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            setPendingQty((p) => ({
                                                                ...p,
                                                                [it.id]: Math.max(1, (p[it.id] ?? it.qty) - 1),
                                                            }))
                                                        }
                                                    >
                                                        -
                                                    </Button>
                                                    <Text fontWeight="700">{pendingQty[it.id] ?? it.qty}</Text>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            setPendingQty((p) => ({
                                                                ...p,
                                                                [it.id]: (p[it.id] ?? it.qty) + 1,
                                                            }))
                                                        }
                                                    >
                                                        +
                                                    </Button>
                                                </HStack>
                                                <Text fontWeight="700" color="black">${lineTotal.toFixed(2)}</Text>
                                                <Button
                                                    variant="ghost"
                                                    color="gray.500"
                                                    onClick={() => {
                                                        removeItem(it.id);
                                                        setPendingQty((p) => {
                                                            const { [it.id]: _, ...rest } = p;
                                                            return rest;
                                                        });
                                                    }}
                                                    aria-label={`Remove ${it.name}`}
                                                >
                                                    <Trash2 size={18} />
                                                </Button>
                                            </HStack>
                                        </Flex>
                                    );
                                })}

                                <HStack w="full" justify="space-between" pt="2">
                                    <HStack gap="3">
                                        <Input placeholder="Coupon code" h="48px" w="220px" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                        <Button h="48px" bg="#f1f3f5" color="black" _hover={{ bg: "#e9ecef" }}>Apply coupon</Button>
                                    </HStack>
                                    <Button
                                        h="48px"
                                        bg="#f1f3f5"
                                        color="black"
                                        loading={isUpdating}
                                        loadingText="Updating..."
                                        spinnerPlacement="end"
                                        _hover={{ bg: "#e9ecef" }}
                                        onClick={handleUpdateCart}
                                    >
                                        Update cart
                                    </Button>
                                </HStack>
                            </VStack>
                            {/* Totals card */}
                            <VStack align="flex-start" gap="4" gridColumn={{ lg: "span 4" }} w="full">
                                <Box border="1px solid" borderColor="gray.200" borderRadius="8px" p="6" w="full">
                                    <Heading as="h4" fontSize="20px" fontWeight="800" mb="4">Cart totals</Heading>
                                    <HStack justify="space-between" py="2" borderBottom="1px solid" borderColor="gray.100">
                                        <Text color="gray.600">Subtotal</Text>
                                        <Text fontWeight="700" color="black">${subtotal.toFixed(2)}</Text>
                                    </HStack>
                                    <HStack justify="space-between" py="3">
                                        <Text color="gray.600">Total</Text>
                                        <Text fontWeight="800" color="black">${subtotal.toFixed(2)}</Text>
                                    </HStack>
                                    <ChakraRouterLink to="/checkout">
                                        <Button mt="4" w="full" h="52px" bg="#f1f3f5" color="black" _hover={{ bg: "#e9ecef" }}>
                                            Proceed to checkout
                                        </Button>
                                    </ChakraRouterLink>
                                </Box>
                            </VStack>
                        </SimpleGrid>
                    )}
                </VStack>
            </Container>
        </Box>
    );
};

export default CartPage;
