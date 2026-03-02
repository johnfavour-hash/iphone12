import { Box, Container, Flex, VStack, Text, Button, Image, Heading, Stack } from "@chakra-ui/react";

export const IPadProShowcase = () => {
  return (
    <Box
      as="section"
      id="ipad-pro-showcase"
      py={{ base: "16", md: "24" }}
      bg="#0f1115"
    >
      <Container maxW="1340px" maxH={"5000PX"}>
        <Box
          bg="#0f1115"
          borderRadius="32px"
          p={{ base: "12", md: "70" }}
          overflow="hidden"
          position="relative"
        >
          <Flex
            direction={{ base: "column-reverse", md: "row" }}
            gap={{ base: "15", md: "0" }}
            align="center"
            justify="space-between"
          >
            {/* Left — iPad Image with floating badge */}
            <Box
              flex="2.7"
              position="relative"
              display="flex"
              justifyContent="center"
              alignItems="center"
              zIndex="1"
            >
              <Image
                src="/images/home-page-cta-ipad-300x240.webp"
                alt="iPad Pro"
                maxW="2000px"
                maxH="1200px"
                h="auto"
                filter="drop-shadow(0 40px 100px rgba(0,0,0,0.9))"
                transform={{ md: "translateX(-60px) scale(2.3)" }}
                transition="transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
                
              />

              {/* Floating "Super Powerful Chip" badge */}
              <Box
        
                position="absolute"
                 maxW="270px"
                maxH="3900px"
                bottom="28%"
                left="24%"
                bg="rgba(255, 255, 255, 0.05)"
                backdropFilter="blur(20px)"
                border="1px solid rgba(255,255,255,0.1)"
                borderRadius="12px"
                px="9"
                py="7"
               
                pointerEvents="none"
              >
                <Text
                  color="white"
                  fontSize="12px"
                  fontWeight="800"
                  mb="1"
                  letterSpacing="0.05em"
                  textTransform="uppercase"
                >
                  Super Powerful Chip
                </Text>
                <Text color="rgba(255,255,255,0.4)" fontSize="10px" lineHeight="3.9">
                  Pellentesque pulvinar habitant morbi tristique maecenas.
                </Text>
              </Box>
            </Box>

            {/* Right — Text Content */}
            <VStack
              gap="8"
              align={{ base: "center", md: "flex-start" }}
              flex="1"
              textAlign={{ base: "center", md: "left" }}
              pl={{ base: "0", md: "12" }}
              zIndex="2"
            >
              <Stack gap="3">
                <Text
                  color="rgba(255,255,255,0.4)"
                  fontSize="sm"
                  fontWeight="700"
                  letterSpacing="0.1em"
                  textTransform="uppercase"
                >
                  From $1099
                </Text>
                <Heading
                  as="h2"
                  fontSize={{ base: "6xl", md: "90px" }}
                  fontWeight="800"
                  lineHeight="0.9"
                  color="white"
                  letterSpacing="-0.04em"
                >
                  iPad Pro
                </Heading>
              </Stack>

              <Text
                color="rgba(255,255,255,0.5)"
                fontSize="lg"
                lineHeight="1.6"
                maxW="400px"
              >
                Libero nunc consequat interdum varius sitamet mattis vulputate ultricies mieget mauris pharetra.
              </Text>

              <Button
                variant="outline"
                color="white"
                borderColor="rgba(255,255,255,0.3)"
                borderRadius="8px"
                px="12"
                h="14"
                fontSize="sm"
                fontWeight="800"
                textTransform="uppercase"
                letterSpacing="0.1em"
                _hover={{ bg: "white", color: "black", borderColor: "white" }}
                transition="all 0.3s"
              >
                Buy Now
              </Button>
            </VStack>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
};
