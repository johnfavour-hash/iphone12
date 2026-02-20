import { Box, Container, SimpleGrid, VStack, HStack, Text, Link } from "@chakra-ui/react";
import { Facebook, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <Box
      as="footer"
      id="footer"
      bg="#111111"
      pt={{ base: "60px", md: "80px" }}
      pb="40px"
      color="white"
    >
      <Container maxW="1200px">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap="12" mb="20">
          {/* Column 1: Brand & Social */}
          <VStack gap="8" align="flex-start">
            <HStack gap="2">
              <Box bg="white" w="2.5" h="5" borderRadius="1px" />
              <Box color="white" fontWeight="800" fontSize="2xl" letterSpacing="-0.03em">
                Gadgets
              </Box>
            </HStack>
            <Text
              color="rgba(255, 255, 255, 0.45)"
              fontSize="14px"
              lineHeight="1.8"
              maxW="285px"
              fontWeight="400"
            >
              Cras gravida bibendum dolor eu varius morbi fermentum velit eget vehicula lorem sodales donec quis volutpat orci.
            </Text>
            <HStack gap="3">
              {[Facebook, Twitter, Linkedin].map((Icon, i) => (
                <Box
                  key={i}
                  as="a"
                  href="#"
                  bg="white"
                  color="#111111"
                  w="36px"
                  h="36px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  borderRadius="full"
                  _hover={{ bg: "gray.100", transform: "translateY(-2px)" }}
                  transition="all 0.2s"
                >
                  <Icon size={16} strokeWidth={2.5} />
                </Box>
              ))}
              {/* Custom 'M' Icon for Medium */}
              <Box
                as="a"
                href="#"
                bg="white"
                color="#111111"
                w="36px"
                h="36px"
                display="flex"
                alignItems="center"
                justifyContent="center"
                borderRadius="full"
                _hover={{ bg: "gray.100", transform: "translateY(-2px)" }}
                transition="all 0.2s"
              >
                <Text fontWeight="900" fontSize="14px">M</Text>
              </Box>
            </HStack>
          </VStack>

          {/* Column 2: Useful Links */}
          <VStack gap="7" align="flex-start">
            <Text fontWeight="800" fontSize="13px" letterSpacing="0.1em" color="white" textTransform="uppercase">
              Useful Links
            </Text>
            <VStack gap="3.5" align="flex-start">
              {["About Us", "Contact Us", "Products", "Login", "Sign Up"].map((item) => (
                <Link
                  key={item}
                  fontSize="14px"
                  color="rgba(255, 255, 255, 0.5)"
                  fontWeight="500"
                  _hover={{ color: "white" }}
                  transition="all 0.2s"
                >
                  {item}
                </Link>
              ))}
            </VStack>
          </VStack>

          {/* Column 3: Custom Area */}
          <VStack gap="7" align="flex-start">
            <Text fontWeight="800" fontSize="13px" letterSpacing="0.1em" color="white" textTransform="uppercase">
              Custom Area
            </Text>
            <VStack gap="3.5" align="flex-start">
              {["My Account", "Tracking List", "Privacy Policy", "Orders", "My Cart"].map((item) => (
                <Link
                  key={item}
                  fontSize="14px"
                  color="rgba(255, 255, 255, 0.5)"
                  fontWeight="500"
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
            <VStack gap="5" align="flex-start">
              <Text fontWeight="800" fontSize="13px" letterSpacing="0.1em" color="white" textTransform="uppercase">
                More Information
              </Text>
              <Text color="rgba(255, 255, 255, 0.45)" fontSize="14px" lineHeight="1.8" fontWeight="400">
                Aliquam faucibus, odio nec commodo aliquam, neque felis placerat dui, a porta ante lectus
              </Text>
            </VStack>

            {/* Payment Logos Style */}
            <HStack gap="5" color="rgba(255, 255, 255, 0.6)" fontSize="10px" fontWeight="900" letterSpacing="0.15em">
              <Text cursor="default">VISA</Text>
              <Text cursor="default">AMERICAN EXPRESS</Text>
              <Text cursor="default">MasterCard</Text>
              <Text cursor="default">PayPal</Text>
            </HStack>
          </VStack>
        </SimpleGrid>

        {/* Bottom Copyright */}
        <Box borderTop="1px solid rgba(255,255,255,0.04)" mt="12" pt="10">
          <Text color="rgba(255, 255, 255, 0.3)" fontSize="12px" fontWeight="400">
            Copyright © 2026 - WordPress Theme by CreativeThemes
          </Text>
        </Box>
      </Container>
    </Box>
  );
};
