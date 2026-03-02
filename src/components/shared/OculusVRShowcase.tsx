import { Box, Container, Flex, Heading, Text, Button, Image, Link } from "@chakra-ui/react";
import { CirclePlay } from "lucide-react";

export const OculusVRShowcase = () => {
  return (
    <Box as="section" bg="white" py="20">
      <Container maxW="1340px">
        <Box
          p={{ base: 8, md: "10%" }}
          borderRadius="25px"
          background="linear-gradient(90deg, #3A23AD 0%, #0B0B0C 100%)"
          color="white"
          overflow="hidden"
          position="relative"
        >
          <Flex direction={{ base: "column", md: "row" }} align="center" justify="space-between" gap={10}>
            {/* Left Side Content */}
            <Box maxW="900px" zIndex="2" transform={{ md: "translateX(-30px)" }}>
              <Heading
                as="h1"
                fontSize={{ base: "4xl", md: "6xl" }}
                mb={10}
                fontWeight="700"
                color="white"
                letterSpacing="-0.02em"
              >
                Oculus VR
              </Heading>
              <Text fontSize="lg" mb={10} color="whiteAlpha.900" lineHeight="tall">
                Ullamcorper malesuada proin libero nunc consequat interdum
                varius consequat mauris nunc congue nisi vitae.
              </Text>

              <Flex align="center" gap={10} wrap="wrap">
                <Button
                  size="sm"
                  bg="white"
                  color="black"
                  px={10}
                  h="14"
                  fontSize="sm"
                  fontWeight="520"
                  borderRadius="8px"
                  _hover={{ bg: "black", color: "white" }}
                  
                >
                  View Offer
                </Button>

                <Link
                  display="flex"
                  alignItems="center"
                  gap={2}
                  fontWeight="700"
                  fontSize="sm"
                  color="white"
                  _hover={{ textDecoration: 'none', opacity: 0.8 }}
                >
                  <CirclePlay size={24} strokeWidth={1.5} />
                  Watch Video
                </Link>
              </Flex>
            </Box>

            {/* Right Side Image */}
            <Box flex="1" display="flex" justifyContent={{ base: "center", md: "flex-end" }} zIndex="1">
              <Image
                src="/images/oculus-img-300x193.webp"
                alt="Oculus VR"
                maxW={{ base: "100%", md: "400px" }}
                transform={{ md: "scale(1.3) translateX(-16px)" }}
                filter="drop-shadow(0 20px 40px rgba(0,0,0,0.6))"
                objectFit="contain"
                
              />
            </Box>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
};
