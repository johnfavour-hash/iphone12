import { Box, Container, Heading, SimpleGrid, Image, VStack, HStack, Text, Button, Flex, chakra } from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import type { ChangeEvent } from "react";
import { useUIStore } from "@stores/ui.store";
import { useCartStore } from "@stores/cart.store";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

// Product list: keep images as-is; set names/prices/categories exactly as requested (top-to-bottom)
const products: Product[] = [
  { id: "airpods-pro", name: "AirPods Pro", price: 249.0, image: "/images/product-7.webp", category: "GADGETS" },
  { id: "airtag", name: "AirTag", price: 29.0, image: "/images/product-10.webp", category: "GADGETS" },
  { id: "apple-watch-series-6", name: "Apple Watch Series 6", price: 399.0, image: "/images/product-1-1.webp", category: "GADGETS" },
  { id: "htc-vive-pro-2", name: "HTC Vive Pro 2", price: 699.0, image: "/images/product-6.webp", category: "GADGETS, GAMING" },
  { id: "razer-blackshark", name: "Razer Blackshark", price: 159.0, image: "/images/product-5.webp", category: "GADGETS, GAMING" },
  { id: "samsung-galaxy-s21", name: "Samsung Galaxy S21", price: 799.0, image: "/images/product-2-1.webp", category: "SMARTPHONES" },
  { id: "valve-index-knuckles", name: "Valve Index Knuckles", price: 149.0, image: "/images/product-8.webp", category: "GAMING" },
  { id: "xbox-elite-controller", name: "XBOX Elite Controller", price: 179.0, image: "/images/product-3.webp", category: "GADGETS, GAMING" },
  { id: "xbox-series-x", name: "XBOX Series X", price: 499.0, image: "/images/product-4.webp", category: "GAMING" },
];



const ChakraSelect = chakra("select");

// Card UI copied from FeaturedProducts for exact look/hover
const ProductCard = ({ product }: { product: Product }) => {
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    if (isAdded) {
      navigate("/cart");
      return;
    }

    setIsAdding(true);
    // Simulate slight network delay for premium feel
    setTimeout(() => {
      useCartStore.getState().addItem({ ...product, qty: 1 });
      setIsAdding(false);
      setIsAdded(true);
    }, 1200);
  };

  return (
    <Box cursor="pointer" role="group">
      <Link to={`/products/${product.id}`}>
        <Box
          bg="#f1f3f5"
          borderRadius="15px"
          h="300px"
          display="flex"
          alignItems="center"
          justifyContent="center"
          overflow="hidden"
          mb="6"
          _groupHover={{ boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            maxW="390px"
            objectFit="contain"
            transition="transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
            _hover={{ transform: "scale(1.09)" }}
          />
        </Box>
      </Link>

      <VStack align="start" gap={1}>
        <Text fontSize="18px" fontWeight="590" color="black">
          {product.name}
        </Text>
        <Text fontSize="15px" fontWeight="500" color="gray.500">
          ${product.price.toFixed(2)}
        </Text>
        <Text fontSize="12px" fontWeight="500" color="gray.500" textTransform="uppercase" letterSpacing="wider">
          {product.category}
        </Text>
        <Box pt="2">
          <Button
            onClick={handleAddToCart}
            loading={isAdding}
            loadingText="Add to cart"
            spinnerPlacement="end"
            size="xs"
            color={isAdded ? "white" : "black"}
            bg={isAdded ? "#633af3" : "#f1f3f5"}
            fontWeight="700"
            fontSize="12px"
            borderRadius="4px"
            px="4"
            h="12"
            mb="3"
            _hover={{ bg: "#633af3", color: "white" }}
          >
            {isAdded ? "View cart" : "Add to cart"}
          </Button>
        </Box>
      </VStack>
    </Box>
  );
};

export default function ProductsPage() {
  const [sortBy, setSortBy] = useState("default");
  const { setHeaderVariant } = useUIStore();

  useEffect(() => {
    setHeaderVariant("light");
    return () => setHeaderVariant("light");
  }, [setHeaderVariant]);

  const sorted = useMemo(() => {
    const arr = [...products];
    if (sortBy === "priceAsc") {
      return arr.sort((a, b) => a.price - b.price);
    }
    if (sortBy === "priceDesc") {
      return arr.sort((a, b) => b.price - a.price);
    }
    return arr;
  }, [sortBy]);

  return (
    <Box bg="white" position="relative">
      {/* Dark backdrop behind transparent navbar */}
      <Box position="absolute" top="0" left="0" w="full" h="120px" bg="#0b0e11" zIndex="0" />
      <Box bg="#0b0e11" color="white" pt="40" pb="28">
        <Container maxW="1300px">
          <HStack justify="center" fontSize="10px" fontWeight="800" letterSpacing="widest" mb="4" color="gray.500">
            <Text>HOME</Text>
            <Text>/</Text>
            <Text color="white">PRODUCTS</Text>
          </HStack>
          <Heading fontSize="6xl" fontWeight="700" textAlign="center" mt="10">Products</Heading>
        </Container>
      </Box>
      <Container maxW="1200px" py="12">
        <Flex justify="space-between" align="center" mb="12">
          <chakra.label htmlFor="sortSelect" fontSize="13px" fontWeight="400" color="gray.400">
            SHOWING ALL 9 RESULTS
          </chakra.label>
          <ChakraSelect
            id="sortSelect"
            title="Sort by"
            aria-label="Sort by"
            value={sortBy}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
            fontSize="sm"
            fontWeight="300"
            color="gray.600"
            px="3"
            py="2"
            h="40px"
            border="1px solid"
            borderColor="gray.300"
            borderRadius="8px"
            outline="none"
            bg="white"
            minW="220px"
          >
            <option value="default">Default sorting</option>
            <option value="popularity">Sort by popularity</option>
            <option value="rating">Sort by average rating</option>
            <option value="latest">Sort by latest</option>
            <option value="priceAsc">Sort by price: low to high</option>
            <option value="priceDesc">Sort by price: high to low</option>
          </ChakraSelect>
        </Flex>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="4">
          {sorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
