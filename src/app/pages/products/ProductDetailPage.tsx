import { Box, Container, Heading, Text, VStack, HStack, Image, Button, SimpleGrid, Stack, chakra, Input, Textarea } from "@chakra-ui/react";
import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useUIStore } from "@stores/ui.store";
import { Star } from "lucide-react";
import { useCartStore } from "@stores/cart.store";

const ChakraRouterLink = chakra(RouterLink);

interface Product {
    name: string;
    price: string;
    category: string;
    image: string;
    description: string;
    fullDescription: string;
}

const productDatabase: Record<string, Product> = {
    "airpods-pro": {
        name: "AirPods Pro",
        price: "$249.00",
        category: "GADGETS",
        image: "/images/product-7.webp",
        description: "Volutpat commodo sed egestas egestas fringilla phasellus faucibus scelerisque eleifend. Massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Id eu nisl nunc mi ipsum faucibus vitae aliquet. Magna sit amet purus gravida quis blandit turpis cursus in. Sagittis eu volutpat odio facilisis. Fermentum leo vel orci porta non pulvinar neque laoreet suspendisse. Sapien faucibus et molestie ac feugiat.",
        fullDescription: "Quis risus sed vulputate odio ut. Scelerisque fermentum dui faucibus in ornare quam viverra. Aliquet sagittis id consectetur purus ut faucibus. Vitae tempus quam pellentesque nec nam aliquam sem."
    },
    "airtag": {
        name: "AirTag",
        price: "$29.00",
        category: "GADGETS",
        image: "/images/product-10.webp",
        description: "Lose your knack for losing things. AirTag is a supereasy way to keep track of your stuff.",
        fullDescription: "Attach one to your keys, slip another one in your backpack. And just like that, they're on your radar in the Find My app."
    },
    "apple-watch-series-6": {
        name: "Apple Watch Series 6",
        price: "$399.00",
        category: "GADGETS",
        image: "/images/product-1-1.webp",
        description: "The future of health is on your wrist. Measure your blood oxygen level with a revolutionary sensor and app.",
        fullDescription: "Apple Watch Series 6 expands its health features with a Blood Oxygen sensor and app. Take an ECG anytime, anywhere. See your fitness metrics at a glance."
    },
    "htc-vive-pro-2": {
        name: "HTC Vive Pro 2",
        price: "$699.00",
        category: "GADGETS, GAMING",
        image: "/images/product-6.webp",
        description: "High resolution VR experience with precise tracking and comfort.",
        fullDescription: "Vive Pro 2 offers superb display clarity and ergonomic design for extended VR sessions."
    },
    "razer-blackshark": {
        name: "Razer Blackshark",
        price: "$159.00",
        category: "GADGETS, GAMING",
        image: "/images/product-5.webp",
        description: "Immersive gaming headset with clear communication.",
        fullDescription: "Designed for esports performance with precise audio staging and comfort."
    },
    "samsung-galaxy-s21": {
        name: "Samsung Galaxy S21",
        price: "$799.00",
        category: "SMARTPHONES",
        image: "/images/product-2-1.webp",
        description: "Powerful performance and pro-grade camera in a sleek smartphone.",
        fullDescription: "Galaxy S21 delivers dynamic display, high-resolution camera, and all-day battery in a refined design suitable for everyday and professional use."
    },
    "valve-index-knuckles": {
        name: "Valve Index Knuckles",
        price: "$149.00",
        category: "GAMING",
        image: "/images/product-8.webp",
        description: "Advanced VR controllers with individual finger tracking.",
        fullDescription: "Knuckles controllers provide immersive interactions with precise tracking and ergonomic comfort for extended virtual reality sessions."
    },
    "xbox-elite-controller": {
        name: "XBOX Elite Controller",
        price: "$179.00",
        category: "GADGETS, GAMING",
        image: "/images/product-3.webp",
        description: "Premium controller with customizable components and performance.",
        fullDescription: "Tailor your gameplay with adjustable-tension thumbsticks, interchangeable parts, and refined ergonomics designed for competitive play."
    },
    "xbox-series-x": {
        name: "XBOX Series X",
        price: "$499.00",
        category: "GAMING",
        image: "/images/product-4.webp",
        description: "Next‑gen console delivering 4K gaming and fast load times.",
        fullDescription: "Series X combines powerful hardware, fast SSD, and advanced features like Quick Resume to provide a premium console experience."
    },
};

export default function ProductDetailPage() {
    const { id = "apple-watch-series-6" } = useParams();
    const product = productDatabase[id] || productDatabase["apple-watch-series-6"];
    const { setHeaderVariant } = useUIStore();
    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");
    const addItem = useCartStore((s) => s.addItem);
    const navigate = useNavigate();
    const [isAdding, setIsAdding] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    useEffect(() => {
        setHeaderVariant("dark");
        return () => setHeaderVariant("light");
    }, [setHeaderVariant]);

    const handleAddToCart = () => {
        setIsAdding(true);
        setTimeout(() => {
            addItem({
                id: id!,
                name: product.name,
                image: product.image,
                qty,
                price: Number(product.price.replace(/[^0-9.]/g, "")) || 0,
            });
            setIsAdding(false);
            setIsAdded(true);
        }, 1200);
    };

    return (
        <Box bg="white" minH="100vh" pt={{ base: "28", md: "32" }}>
            <Container maxW="1200px" pt="12" pb="24">
                <Box mb="12">
                    <HStack gap="4" fontSize="11px" fontWeight="800" letterSpacing="0.1em">
                        <ChakraRouterLink to="/" color="#633af3" _hover={{ textDecoration: "none", opacity: 0.8 }}>
                            HOME
                        </ChakraRouterLink>
                        <Text color="rgba(0,0,0,0.3)">/</Text>
                        <ChakraRouterLink to="/products" color="#633af3" _hover={{ textDecoration: "none", opacity: 0.8 }}>
                            {product.category}
                        </ChakraRouterLink>
                        <Text color="rgba(0,0,0,0.3)">/</Text>
                        <Text color="rgba(0,0,0,0.6)">{product.name.toUpperCase()}</Text>
                    </HStack>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 12, lg: 20 }}>
                    <Box bg="#f6f7f9" borderRadius="12px" p={{ base: 8, md: 16 }} display="flex" alignItems="center" justifyContent="center" h={{ base: "400px", md: "580px" }}>
                        <Image src={product.image} alt={product.name} maxH="90%" maxW="90%" objectFit="contain" />
                    </Box>

                    <VStack align="flex-start" gap="8">
                        <VStack align="flex-start" gap="2">
                            <Heading as="h1" fontSize="42px" fontWeight="600" letterSpacing="-0.02em" color="black">{product.name}</Heading>
                            <Text fontSize="20px" fontWeight="600" color="gray.600" lineHeight="4.0">{product.price}</Text>
                        </VStack>

                        <Text color="rgba(0,0,0,0.6)" fontSize="15px" lineHeight="1.8">
                            {product.description}
                        </Text>
                        <Text color="rgba(0,0,0,0.6)" fontSize="15px" lineHeight="1.8">
                            {product.fullDescription}
                        </Text>

                        <Box w="full" borderTop="1px solid" borderColor="gray.200" />
                        <Stack direction={{ base: "column", sm: "row" }} gap="4" w="full">
                            <HStack bg="white" border="1px solid" borderColor="gray.200" borderRadius="8px" px="4" h={{ base: "48px", md: "54px" }} gap="6">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    fontSize={{ base: "16px", md: "18px" }}
                                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                                    aria-label="Decrease quantity"
                                >
                                    -
                                </Button>
                                <Text fontWeight="800" fontSize={{ base: "16px", md: "18px" }} color="black">
                                    {qty}
                                </Text>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    fontSize={{ base: "16px", md: "18px" }}
                                    onClick={() => setQty((q) => q + 1)}
                                    aria-label="Increase quantity"
                                >
                                    +
                                </Button>
                            </HStack>
                            <Button
                                bg="#f1f3f5"
                                color="black"
                                h={{ base: "48px", md: "54px" }}
                                px={{ base: 8, md: 10 }}
                                borderRadius="6px"
                                fontWeight="800"
                                fontSize="12px"
                                loading={isAdding}
                                loadingText="Adding..."
                                spinnerPlacement="end"
                                _hover={{ bg: "#633af3", color: "white" }}
                                flex="1"
                                aria-label={`Add to cart: ${product.name}`}
                                onClick={handleAddToCart}
                            >
                                Add to cart
                            </Button>
                            {isAdded && (
                                <Button
                                    bg="#f1f3f5"
                                    color="black"
                                    h={{ base: "48px", md: "54px" }}
                                    px={{ base: 8, md: 10 }}
                                    borderRadius="6px"
                                    fontWeight="800"
                                    fontSize="12px"
                                    _hover={{ bg: "#633af3", color: "white" }}
                                    flex="1"
                                    onClick={() => navigate("/cart")}
                                >
                                    View cart
                                </Button>
                            )}
                        </Stack>

                        <Box pt="6" borderTop="1px solid" borderColor="gray.100" w="full">
                            <Text fontSize="11px" fontWeight="800" color="rgba(0,0,0,0.4)" letterSpacing="0.05em">
                                CATEGORY: <Text as="span" color="black">{product.category}</Text>
                            </Text>
                        </Box>
                    </VStack>
                </SimpleGrid>
            </Container>
            <Container maxW="1200px" pb="24">
                <Box borderBottom="1px solid" borderColor="gray.200">
                    <HStack justify="center" gap="8">
                        <Box
                            as="button"
                            fontSize="12px"
                            fontWeight="800"
                            letterSpacing="0.1em"
                            color={activeTab === "description" ? "#633af3" : "gray.600"}
                            pb="3"
                            borderBottom={activeTab === "description" ? "3px solid #633af3" : "3px solid transparent"}
                            onClick={() => setActiveTab("description")}
                        >
                            DESCRIPTION
                        </Box>
                        <Box
                            as="button"
                            fontSize="12px"
                            fontWeight="800"
                            letterSpacing="0.1em"
                            color={activeTab === "reviews" ? "#633af3" : "gray.600"}
                            pb="3"
                            borderBottom={activeTab === "reviews" ? "3px solid #633af3" : "3px solid transparent"}
                            onClick={() => setActiveTab("reviews")}
                        >
                            REVIEWS (0)
                        </Box>
                    </HStack>
                </Box>
                <Box maxW="900px" mx="auto" pt="6">
                    {activeTab === "description" ? (
                        <VStack align="flex-start" gap="6">
                            <Text color="rgba(0,0,0,0.7)" fontSize="15px" lineHeight="1.9">
                                {product.description}
                            </Text>
                            <Text color="rgba(0,0,0,0.7)" fontSize="15px" lineHeight="1.9">
                                {product.fullDescription}
                            </Text>
                        </VStack>
                    ) : (
                        <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 10, md: 16 }}>
                            <VStack align="flex-start" gap="3">
                                <Heading as="h4" fontSize="24px" fontWeight="800" color="black">
                                    Reviews
                                </Heading>
                                <Text color="gray.600" fontSize="14px">
                                    There are no reviews yet.
                                </Text>
                            </VStack>
                            <VStack align="flex-start" gap="6">
                                <Heading as="h5" fontSize="18px" fontWeight="800" color="black">
                                    Be the first to review “{product.name}”
                                </Heading>
                                <Text color="gray.600" fontSize="13px">
                                    Your email address will not be published. Required fields are marked <Text as="span" color="red.500">*</Text>
                                </Text>
                                <VStack align="flex-start" gap="2" w="full">
                                    <Text fontSize="12px" fontWeight="800" color="gray.600" letterSpacing="0.06em">
                                        YOUR RATING <Text as="span" color="red.500">*</Text>
                                    </Text>
                                    <HStack gap="2">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <Box
                                                as="button"
                                                key={i}
                                                onClick={() => {/* rating is visual only for now */ }}
                                                color="#f59e0b"
                                                _hover={{ opacity: 0.8 }}
                                            >
                                                <Star size={18} />
                                            </Box>
                                        ))}
                                    </HStack>
                                </VStack>
                                <SimpleGrid columns={{ base: 1, md: 2 }} gap="4" w="full">
                                    <VStack align="flex-start" gap="2">
                                        <Text fontSize="12px" fontWeight="800" color="gray.700">Name <Text as="span" color="red.500">*</Text></Text>
                                        <Input h="48px" borderRadius="8px" borderColor="gray.200" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                    </VStack>
                                    <VStack align="flex-start" gap="2">
                                        <Text fontSize="12px" fontWeight="800" color="gray.700">Email <Text as="span" color="red.500">*</Text></Text>
                                        <Input type="email" h="48px" borderRadius="8px" borderColor="gray.200" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                    </VStack>
                                    <Box gridColumn={{ md: "span 2" }}>
                                        <VStack align="flex-start" gap="2">
                                            <Text fontSize="12px" fontWeight="800" color="gray.700">Your review <Text as="span" color="red.500">*</Text></Text>
                                            <Textarea h="180px" borderRadius="8px" borderColor="gray.200" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                        </VStack>
                                    </Box>
                                </SimpleGrid>
                                <HStack align="center" gap="3">
                                    <input type="checkbox" title="Save my info" aria-label="Save my name, email, and website in this browser for the next time I comment." />
                                    <Text color="gray.600" fontSize="14px">
                                        Save my name, email, and website in this browser for the next time I comment.
                                    </Text>
                                </HStack>
                                <Button bg="#f1f3f5" color="black" px="6" h="48px" borderRadius="8px" fontWeight="700" _hover={{ bg: "#e9ecef" }}>
                                    Submit
                                </Button>
                            </VStack>
                        </SimpleGrid>
                    )}
                </Box>
            </Container>
            <Container maxW="1200px" pb="24">
                <VStack align="flex-start" gap="8">
                    <Heading as="h3" fontSize="md" fontWeight="800" color="black" textTransform="uppercase">Related products</Heading>
                    <SimpleGrid columns={{ base: 1, md: 4 }} gap="6">
                        {["airtag", "htc-vive-pro-2", "razer-blackshark", "apple-watch-series-6"].map((rid) => {
                            const rp = productDatabase[rid];
                            return (
                                <Box key={rid} cursor="pointer">
                                    <RouterLink to={`/products/${rid}`}>
                                        <Box bg="#f1f3f5" borderRadius="12px" h="220px" display="flex" alignItems="center" justifyContent="center" overflow="hidden" mb="4">
                                            <Image src={rp.image} alt={rp.name} maxW="280px" objectFit="contain" />
                                        </Box>
                                    </RouterLink>
                                    <VStack align="flex-start" gap="1">
                                        <Text fontSize="16px" fontWeight="600" color="black">{rp.name}</Text>
                                        <Text fontSize="14px" fontWeight="500" color="gray.600">{rp.price}</Text>
                                        <Text fontSize="11px" fontWeight="600" color="gray.500" textTransform="uppercase" letterSpacing="0.05em">{rp.category}</Text>
                                        <Button
                                            size="xs"
                                            color="black"
                                            bg="#f1f3f5"
                                            fontWeight="700"
                                            fontSize="12px"
                                            borderRadius="4px"
                                            px="4"
                                            h="10"
                                            mt="2"
                                            _hover={{ bg: "#633af3", color: "white" }}
                                        >
                                            Add to cart
                                        </Button>
                                    </VStack>
                                </Box>
                            );
                        })}
                    </SimpleGrid>
                </VStack>
            </Container>
        </Box>
    );
}
