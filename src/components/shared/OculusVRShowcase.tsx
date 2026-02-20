import { Box, Container, Flex, Heading, Text, Button, Image, HStack, Stack } from "@chakra-ui/react";
import { CirclePlay } from "lucide-react";

export const OculusVRShowcase = () => {
  return (
    <Box as="section" bg="white" py="14">
      <Container maxW="1300px">
        <Box
          position="relative"
          borderRadius="20px"
          overflow="hidden"
          background="linear-gradient(to right, #3b1df2 0%, #0f1115 60%)"
          minH="450px"
          display="flex"
          alignItems="center"
        >
          <Flex
            direction={{ base: "column", md: "row" }}
            w="full"
            px={{ base: "8", md: "16" }}
            py="12"
            align="center"
          >
            {/* Text Content */}
            <Stack gap="6" flex="1" zIndex="2">
              <Heading
                as="h2"
                color="white"
                fontSize={{ base: "4xl", md: "6xl" }}
                fontWeight="800"
                letterSpacing="-0.02em"
              >
                Oculus VR
              </Heading>

              <Text color="white" opacity={0.8} maxW="480px" fontSize="md" lineHeight="tall">
                Ullamcorper malesuada proin libero nunc consequat interdum varius
                consequat mauris nunc congue nisi vitae.
              </Text>

              <HStack gap="6" pt="2">
                <Button
                  bg="white"
                  color="black"
                  px="10"
                  h="14"
                  fontSize="sm"
                  fontWeight="800"
                  borderRadius="8px"
                  _hover={{ bg: "gray.200", transform: "translateY(-2px)" }}
                  transition="all 0.2s"
                >
                  View Offer
                </Button>

                <HStack
                  gap="2"
                  cursor="pointer"
                  color="white"
                  transition="opacity 0.2s"
                  _hover={{ opacity: 0.7 }}
                >
                  <CirclePlay size={24} strokeWidth={1.5} />
                  <Text fontSize="sm" fontWeight="700">Watch Video</Text>
                </HStack>
              </HStack>
            </Stack>

            {/* VR Headset Image */}
            <Box flex="1" display="flex" justifyContent="flex-end" position="relative">
              <Image
                src="/images/oculus-img-300x193.webp"
                alt="Oculus VR"
                maxW={{ base: "100%", md: "120%" }}
                transform={{ base: "none", md: "scale(1.1) translateX(40px)" }}
                objectFit="contain"
              />
            </Box>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
};
