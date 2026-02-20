import { Box, Container, Heading, Text, SimpleGrid, Image, Flex, Button, Stack } from "@chakra-ui/react";

const products = [
  { name: "AirPods Pro", price: "$249.00", category: "GADGETS", img: "/images/product-2-1.webp" },
  { name: "AirTag", price: "$29.00", category: "GADGETS", img: "/images/product-5.webp" },
  { name: "Apple Watch Series 6", price: "$399.00", category: "GADGETS", img: "/images/product-1-1.webp" },
  { name: "HTC Vive Pro 2", price: "$699.00", category: "GADGETS, GAMING", img: "/images/product-6.webp" },
  { name: "Razer Blackshark", price: "$159.00", category: "GADGETS, GAMING", img: "/images/product-7.webp" },
  { name: "Samsung Galaxy S21", price: "$799.00", category: "SMARTPHONES", img: "/images/product-10.webp" },
];

export const FeaturedProducts = () => {
  return (
    <Box as="section" bg="white" py="20" id="featured-products">
      <Container maxW="1200px">
        {/* Header */}
        <Flex justify="space-between" align="flex-end" mb="12">
          <Box>
            <Heading as="h2" fontSize="3xl" fontWeight="800" color="black" mb="1">
              Featured Products
            </Heading>
            <Text color="gray.400" fontSize="sm" fontWeight="500">
              Feugiat pretium nibh ipsum consequat commodo.
            </Text>
          </Box>
          <Button
            variant="outline"
            size="sm"
            fontSize="xs"
            fontWeight="700"
            borderRadius="4px"
            px="6"
            color="black"
            borderColor="gray.300"
            _hover={{ bg: "gray.50" }}
          >
            View All
          </Button>
        </Flex>

        {/* Grid */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
};

const ProductCard = ({ name, price, category, img }: {
  name: string;
  price: string;
  category: string;
  img: string;
}) => {
  return (
    <Box cursor="pointer" role="group">
      {/* Image Box */}
      <Box
        bg="#f1f3f5"
        borderRadius="12px"
        h="260px"
        display="flex"
        alignItems="center"
        justifyContent="center"
        overflow="hidden"
        mb="4"
        transition="all 0.3s"
        _groupHover={{ boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
      >
        <Image
          src={img}
          alt={name}
          maxW="170px"
          objectFit="contain"
          transition="transform 0.4s ease"
          _groupHover={{ transform: "scale(1.08)" }}
        />
      </Box>

      {/* Info */}
      <Stack gap="1">
        <Text fontSize="13px" fontWeight="800" color="black">
          {name}
        </Text>
        <Text fontSize="12px" fontWeight="700" color="gray.500">
          {price}
        </Text>
        <Text fontSize="10px" fontWeight="800" color="gray.300" textTransform="uppercase" letterSpacing="wider">
          {category}
        </Text>

        <Box pt="2">
          <Button
            size="xs"
            variant="outline"
            color="black"
            borderColor="gray.300"
            fontWeight="700"
            fontSize="11px"
            borderRadius="4px"
            px="4"
            h="7"
            _hover={{ bg: "gray.50", borderColor: "gray.400" }}
          >
            Add to cart
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};
