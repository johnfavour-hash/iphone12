import { Box, Container, Flex, VStack, Text, Button, Image, Heading, Stack } from "@chakra-ui/react";

export const IPadProShowcase = () => {
  return (
    <Box
      as="section"
      id="ipad-pro-showcase"
      py={{ base: "16", md: "24" }}
      bg="#0f1115"
    >
      <Container maxW="1200px">
        <Flex
          direction={{ base: "column-reverse", md: "row" }}
          gap={{ base: "10", md: "0" }}
          align="center"
        >
          {/* Left — iPad Image with floating badge */}
          <Box
            flex="1.2"
            position="relative"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Image
              src="/images/home-page-cta-ipad-300x240.webp"
              alt="iPad Pro"
              maxW={{ base: "90%", md: "110%" }}
              h="auto"
              filter="drop-shadow(0 40px 80px rgba(0,0,0,0.7))"
              transition="transform 0.6s ease"
              _hover={{ transform: "scale(1.03)" }}
            />

            {/* Floating "Super Powerful Chip" badge */}
            <Box
              position="absolute"
              bottom="28%"
              left="30%"
              bg="rgba(20, 20, 30, 0.75)"
              backdropFilter="blur(12px)"
              border="1px solid rgba(255,255,255,0.12)"
              borderRadius="8px"
              px="4"
              py="3"
              maxW="190px"
              pointerEvents="none"
            >
              <Text
                color="white"
                fontSize="11px"
                fontWeight="800"
                mb="1"
                letterSpacing="0.01em"
              >
                Super Powerful Chip
              </Text>
              <Text color="rgba(255,255,255,0.55)" fontSize="9px" lineHeight="1.5">
                Pellentesque pulvinar habitant morbi tristique maecenas.
              </Text>
            </Box>
          </Box>

          {/* Right — Text Content */}
          <VStack
            gap="6"
            align={{ base: "center", md: "flex-start" }}
            flex="1"
            textAlign={{ base: "center", md: "left" }}
            pl={{ base: "0", md: "10" }}
          >
            <Stack gap="2">
              <Text color="rgba(255,255,255,0.5)" fontSize="13px" fontWeight="600">
                From $1099
              </Text>
              <Heading
                as="h2"
                fontSize={{ base: "56px", md: "80px" }}
                fontWeight="800"
                lineHeight="1"
                color="white"
                letterSpacing="-0.03em"
              >
                iPad Pro
              </Heading>
            </Stack>

            <Stack gap="0">
              <Text color="rgba(255,255,255,0.55)" fontSize="sm" lineHeight="1.8">
                Libero nunc consequat interdum
              </Text>
              <Text color="rgba(255,255,255,0.55)" fontSize="sm" lineHeight="1.8">
                Varius sitamet mattis vulputate
              </Text>
              <Text color="rgba(255,255,255,0.55)" fontSize="sm" lineHeight="1.8">
                Ultricies mieget mauris pharetra
              </Text>
            </Stack>

            <Button
              variant="outline"
              color="white"
              borderColor="rgba(255,255,255,0.5)"
              borderRadius="4px"
              px="10"
              h="11"
              fontSize="sm"
              fontWeight="700"
              _hover={{ bg: "rgba(255,255,255,0.08)", borderColor: "white" }}
              transition="all 0.2s"
            >
              Buy Now
            </Button>
          </VStack>
        </Flex>
      </Container>
    </Box>
  );
};
