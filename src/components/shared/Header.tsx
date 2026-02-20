import { Box, Container, Flex, HStack, Link } from "@chakra-ui/react";
import { Search, User, ShoppingBag } from "lucide-react";

export const Header = () => {
  return (
    <Box as="header" position="absolute" top="0" w="full" zIndex="20" pt="10">
      <Container maxW="1200px">
        <Flex align="center" justify="space-between">
          {/* Logo */}
          <HStack gap="2">
            <Box bg="white" w="2.5" h="5" borderRadius="1px" />
            <Box color="white" fontWeight="800" fontSize="xl" letterSpacing="-0.02em">
              Gadgets
            </Box>
          </HStack>

          {/* Nav */}
          <HStack gap="10" display={{ base: "none", md: "flex" }}>
            {["Home", "Products", "About Us", "Blog", "Contact Us"].map((item) => (
              <Link 
                key={item} 
                color="white" 
                fontSize="11px" 
                fontWeight="800" 
                textTransform="uppercase"
                letterSpacing="0.1em"
                opacity={item === "Home" ? 1 : 0.6}
                _hover={{ opacity: 1, textDecoration: "none" }}
              >
                {item}
              </Link>
            ))}
          </HStack>

          {/* Icons */}
          <HStack gap="6" color="white">
            <Search size={18} strokeWidth={2.5} cursor="pointer" />
            <User size={18} strokeWidth={2.5} cursor="pointer" />
            <ShoppingBag size={18} strokeWidth={2.5} cursor="pointer" />
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};