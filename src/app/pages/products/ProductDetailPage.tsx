import { Box, Container, Heading, Text, VStack, HStack, Image, Button, SimpleGrid, Stack, Input, Textarea, Checkbox } from "@chakra-ui/react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@components/shared/Header";
import { Footer } from "@components/shared/Footer";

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
        image: "/images/product-1-1.webp",
        description: "Experience immersive sound with Active Noise Cancellation. Transparency mode lets you hear the world around you.",
        fullDescription: "AirPods Pro have been designed to deliver Active Noise Cancellation for immersive sound. Transparency mode so you can hear your surroundings and a customizable fit for all-day comfort."
    },
    "airtag": {
        name: "AirTag",
        price: "$29.00",
        category: "GADGETS",
        image: "/images/product-2-1.webp",
        description: "Lose your knack for losing things. AirTag is a supereasy way to keep track of your stuff.",
        fullDescription: "Attach one to your keys, slip another one in your backpack. And just like that, they're on your radar in the Find My app."
    },
    "apple-watch-series-6": {
        name: "Apple Watch Series 6",
        price: "$399.00",
        category: "GADGETS",
        image: "/images/product-3.webp",
        description: "The future of health is on your wrist. Measure your blood oxygen level with a revolutionary sensor and app.",
        fullDescription: "Apple Watch Series 6 expands its health features with a Blood Oxygen sensor and app. Take an ECG anytime, anywhere. See your fitness metrics at a glance."
    },
};

export default function ProductDetailPage() {
    const { id = "apple-watch-series-6" } = useParams();
    const product = productDatabase[id] || productDatabase["apple-watch-series-6"];

    return (
        <Box bg="white" minH="100vh">
            <Header />
            <Container maxW="1200px" pt="12" pb="24">
                <Box mb="12">
                    <HStack gap="2" fontSize="11px" color="rgba(0,0,0,0.4)" fontWeight="800" letterSpacing="0.1em">
                        <Link to="/">HOME</Link>
                        <Text>/</Text>
                        <Link to="/products">{product.category}</Link>
                        <Text>/</Text>
                        <Text color="black">{product.name.toUpperCase()}</Text>
                    </HStack>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2 }} gap={{ base: 12, lg: 20 }}>
                    <Box bg="#f6f7f9" borderRadius="12px" p={{ base: 8, md: 16 }} display="flex" alignItems="center" justifyContent="center" h={{ base: "400px", md: "580px" }}>
                        <Image src={product.image} alt={product.name} maxH="90%" maxW="90%" objectFit="contain" />
                    </Box>

                    <VStack align="flex-start" gap="8">
                        <VStack align="flex-start" gap="2">
                            <Heading as="h1" fontSize={{ base: "28px", md: "42px" }} fontWeight="700" letterSpacing="-0.02em">{product.name}</Heading>
                            <Text fontSize={{ base: "20px", md: "24px" }} fontWeight="700">{product.price}</Text>
                        </VStack>

                        <Text color="rgba(0,0,0,0.6)" fontSize={{ base: "14px", md: "15px" }} lineHeight="1.8">
                            {product.description}
                        </Text>

                        <Stack direction={{ base: "column", sm: "row" }} gap="4" w="full" pt="4">
                            <HStack bg="#f8f9fa" borderRadius="6px" px="4" h={{ base: "48px", md: "54px" }} gap="6">
                                <Button variant="ghost" size="sm" fontSize={{ base: "16px", md: "18px" }}>-</Button>
                                <Text fontWeight="700">1</Text>
                                <Button variant="ghost" size="sm" fontSize={{ base: "16px", md: "18px" }}>+</Button>
                            </HStack>
                            <Button bg="#f1f3f5" color="black" h={{ base: "48px", md: "54px" }} px={{ base: 8, md: 10 }} borderRadius="6px" fontWeight="800" fontSize="12px" _hover={{ bg: "black", color: "white" }} flex="1" aria-label={`Add to cart: ${product.name}`}>
                                ADD TO CART
                            </Button>
                        </Stack>
                        
                        <Box pt="6" borderTop="1px solid" borderColor="gray.100" w="full">
                            <Text fontSize="11px" fontWeight="800" color="rgba(0,0,0,0.4)" letterSpacing="0.05em">
                                CATEGORY: <Text as="span" color="black">{product.category}</Text>
                            </Text>
                        </Box>
                    </VStack>
                </SimpleGrid>
            </Container>
            <Footer />
        </Box>
    );
}
