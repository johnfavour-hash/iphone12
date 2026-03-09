import { Box, Container, Heading, Text, SimpleGrid, Image, Flex, Button, Stack } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const products = [
  { name: "AirPods Pro", price: "$249.00", category: "GADGETS", img: "/images/product-7.webp" },
  { name: "AirTag", price: "$29.00", category: "GADGETS", img: "/images/product-10.webp" },
  { name: "Apple Watch Series 6", price: "$399.00", category: "GADGETS", img: "/images/product-1-1.webp" },
  { name: "HTC Vive Pro 2", price: "$699.00", category: "GADGETS, GAMING", img: "/images/product-6.webp" },
  { name: "Razer Blackshark", price: "$159.00", category: "GADGETS, GAMING", img: "/images/product-5.webp" },
  { name: "Samsung Galaxy S21", price: "$799.00", category: "SMARTPHONES", img: "/images/product-2-1.webp" },
];

export const FeaturedProducts = ({ title = "Featured Products" }: { title?: string }) => {
  return (
    <Box as="section" bg="white" py="20" id="featured-products">
      <Container maxW="1200px">
        {/* Header */}
        <Flex justify="space-between" align="flex-end" mb="12">
          <Box>
            <Heading as="h2" fontSize="3xl" fontWeight="640" color="black" mb="1">
              {title}
            </Heading>
            <Text color="gray.500" fontSize="sm" fontWeight="400" >
              Feugiat pretium nibh ipsum consequat commodo.
            </Text>
          </Box>
          <Button
            variant="outline"
            size="xl"
            fontSize="6xs"
            fontWeight="450"
            borderRadius="4px"
            px="6"
            color="black"
            bg={"gray.200"}
            _hover={{ bg: "#633af3", color: "white" }}
          >
            View All
          </Button>
        </Flex>

        {/* Grid */}
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="4">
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
      <Link to={`/products/${name.toLowerCase().replace(/\s+/g, "-")}`}>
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
            src={img}
            alt={name}
            maxW="390px"
            objectFit="contain"
            transition="transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
            _hover={{ transform: "scale(1.09)" }}
          />
        </Box>
      </Link>

      {/* Info */}
      <Stack gap="1">
        <Text fontSize="18px" fontWeight="590" color="black">
          {name}
        </Text>
        <Text fontSize="15px" fontWeight="500" color="gray.500">
          {price}
        </Text>
        <Text fontSize="12px" fontWeight="500" color="gray.500" textTransform="uppercase" letterSpacing="wider">
          {category}
        </Text>

        <Box pt="2">
          <Button
            size="xs"
            color="black"
            bg="#f1f3f5"
            fontWeight="700"
            fontSize="12px"
            borderRadius="4px"
            px="4"
            h="10"
            mb="3"
            _hover={{ bg: "#633af3", color: "white" }}
          >
            Add to cart
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};
