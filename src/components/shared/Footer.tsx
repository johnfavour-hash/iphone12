import { Box, Container, SimpleGrid, VStack, HStack, Text, Link, Flex } from "@chakra-ui/react";
import { Facebook, Twitter, Linkedin, MessageSquare } from "lucide-react";

export const Footer = () => {
  return (
    <Box
      as="footer"
      id="footer"
      bg="#111111"
      py={{ base: "80px", md: "100px" }}
      color="white"
      borderTop="1px solid rgba(255,255,255,0.05)"
    >
      <Container maxW="1200px">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap="12">
          {/* Column 1: Brand & Social */}
          <VStack gap="8" align="flex-start">
            <HStack gap="2">
              <Box bg="white" w="2.5" h="5" borderRadius="1px" />
              <Box color="white" fontWeight="800" fontSize="xl" letterSpacing="-0.02em">
                Gadgets
              </Box>
            </HStack>
            <Text
              color="gray.500"
              fontSize="14px"
              lineHeight="1.7"
              maxW="280px"
            >
              Cras gravida bibendum dolor eu varius morbi fermentum velit eget vehicula lorem sodales donec quis volutpat orci.
            </Text>
            <HStack gap="3">
              {[Facebook, Twitter, Linkedin, MessageSquare].map((Icon, i) => (
                <Box
                  key={i}
                  as="a"
                  href="#"
                  bg="white"
                  color="#111111"
                  p="2"
                  borderRadius="full"
                  _hover={{ bg: "gray.200", transform: "translateY(-2px)" }}
                  transition="all 0.2s"
                >
                  <Icon size={16} />
                </Box>
              ))}
            </HStack>
          </VStack>

          {/* Column 2: Useful Links */}
          <VStack gap="6" align="flex-start">
            <Text fontWeight="800" fontSize="13px" letterSpacing="widest" color="white" textTransform="uppercase">
              Useful Links
            </Text>
            <VStack gap="3" align="flex-start">
              {["About Us", "Contact Us", "Products", "Login", "Sign Up"].map((item) => (
                <Link
                  key={item}
                  fontSize="14px"
                  color="gray.500"
                  _hover={{ color: "white" }}
                  transition="all 0.2s"
                >
                  {item}
                </Link>
              ))}
            </VStack>
          </VStack>

          {/* Column 3: Custom Area */}
          <VStack gap="6" align="flex-start">
            <Text fontWeight="800" fontSize="13px" letterSpacing="widest" color="white" textTransform="uppercase">
              Custom Area
            </Text>
            <VStack gap="3" align="flex-start">
              {["My Account", "Tracking List", "Privacy Policy", "Orders", "My Cart"].map((item) => (
                <Link
                  key={item}
                  fontSize="14px"
                  color="gray.500"
                  _hover={{ color: "white" }}
                  transition="all 0.2s"
                >
                  {item}
                </Link>
              ))}
            </VStack>
          </VStack>

          {/* Column 4: Information & Payment */}
          <VStack gap="8" align="flex-start">
            <VStack gap="4" align="flex-start">
              <Text fontWeight="800" fontSize="13px" letterSpacing="widest" color="white" textTransform="uppercase">
                More Information
              </Text>
              <Text color="gray.500" fontSize="14px" lineHeight="1.7">
                Aliquam faucibus, odio nec commodo aliquam, neque felis placerat dui, a porta ante lectus
              </Text>
            </VStack>
            <HStack gap="6" color="gray.600" fontSize="sm" fontWeight="800">
              <Text>VISA</Text>
              <Text>AMEX</Text>
              <Text>MASTERCARD</Text>
              <Text>PAYPAL</Text>
            </HStack>
          </VStack>
        </SimpleGrid>

        {/* Bottom Copyright */}
        <Box borderTop="1px solid rgba(255,255,255,0.05)" mt="20" pt="8">
          <Text color="gray.600" fontSize="12px">
            Copyright © {new Date().getFullYear()} - WordPress Theme by CreativeThemes
          </Text>
        </Box>
      </Container>
    </Box>
  );
};
