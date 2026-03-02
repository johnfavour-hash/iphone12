import { Box, Container, Heading, Text, VStack, HStack, Image, Button, SimpleGrid, Flex } from "@chakra-ui/react";
import { Footer } from "@components/shared/Footer";
import { useEffect, useState } from "react";
import { useUIStore } from "@stores/ui.store";

export default function AboutPage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const { setHeaderVariant } = useUIStore();

  useEffect(() => {
    setHeaderVariant("light");
    return () => setHeaderVariant("light");
  }, [setHeaderVariant]);

  return (
    <Box bg="white" position="relative">
      {/* Dark backdrop behind transparent navbar */}
      <Box position="absolute" top="0" left="0" w="full" h={{ base: "140px", md: "190px" }} bg="#0b0e11" zIndex="0" />
      {/* Header Section */}
      <Box bg="#0b0e11" color="white" pt={{ base: "40", md: "56" }} pb={{ base: "24", md: "40" }}>
        <Container maxW="1300px">
          <Flex justify="center" fontSize="10px" fontWeight="800" letterSpacing="widest" mb="4" opacity="0.6">
            <Text>HOME</Text>
            <Text>/</Text>
            <Text color="white" opacity="1">ABOUT US</Text>
          </Flex>
          <Heading fontSize={{ base: "3xl", md: "6xl" }} fontWeight="800" textAlign="center">About Us</Heading>
        </Container>
      </Box>

      {/* Main Content */}
      <Box position="relative">
        <Container maxW="1200px" py="20">
          {/* Team Image Section with Overlap */}
          <VStack gap="0" mb="0" mt={{ base: "-120px", md: "-210px" }}>
            <Box borderRadius="15px" overflow="hidden" maxW="1200px" w="full" mb="0" boxShadow="0 10px 30px rgba(0,0,0,0.1)">
              <Image src="/images/about-us-team-768x354.webp" alt="Team" w="full" objectFit="cover" />
            </Box>

            {/* Team Members Grid with Background */}
            <Box bg="#f5f5f5" w="full" py="8" px="6" borderTopRadius="0" borderBottomRadius="9px" mt="-2">
              <SimpleGrid columns={{ base: 1, md: 4 }} gap="6" w="full">
                {[
                  { name: "Amber Murphy", role: "Founder & Director" },
                  { name: "Aaron Foster", role: "Marketing & Technologies" },
                  { name: "Beatrice Carpenter", role: "Finance & Legal" },
                  { name: "Terry Banks", role: "Support & Care" }
                ].map((member) => (
                  <Box key={member.name} textAlign="center">
                    <Heading fontSize="md" fontWeight="600" color="black" mb="1">{member.name}</Heading>
                    <Text fontSize="sm" color="black" mb="3">{member.role}</Text>
                    <Text fontSize="sm" color="black" lineHeight="1.6">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </Text>
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
          </VStack>

          {/* Main Content Section */}
          <VStack gap="8" textAlign="center" py={{ base: "12", md: "20" }}>
            <Heading fontSize="2xl" fontWeight="700" color="black">
              Quisque Scelerisque Nisi Sodales
            </Heading>
            <Heading fontSize="2xl" fontWeight="700" color="black">
              Duis Nonrisus Vel Imperdiet
            </Heading>

            {/* Stats Section */}
            <HStack gap={{ base: 6, md: 12 }} justify="center" py="8" wrap="wrap">
              {[
                { number: "3,000", label: "BRANDS SOLD" },
                { number: "2,500", label: "HAPPY CLIENTS" },
                { number: "100%", label: "SATISFACTION RATE" }
              ].map((stat) => (
                <VStack key={stat.label} gap="2">
                  <Heading fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700" color="#633af3">{stat.number}</Heading>
                  <Text fontSize={{ base: "10px", md: "xs" }} fontWeight="600" color="gray.600" letterSpacing="0.1em">{stat.label}</Text>
                </VStack>
              ))}
            </HStack>

            {/* Description */}
            <Text fontSize={{ base: "sm", md: "sm" }} color="gray.600" maxW="600px" lineHeight="1.8" px={{ base: 4, md: 0 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </Text>

            {/* CTA Buttons */}
            <HStack gap={{ base: 4, md: 6 }} pt="4" wrap="wrap" justify="center">
              <Button
                bg="black"
                color="white"
                px={{ base: 6, md: 8 }}
                py={{ base: 2, md: 2 }}
                fontSize={{ base: "sm", md: "sm" }}
                fontWeight="600"
                borderRadius="6px"
                _hover={{ bg: "gray.800" }}
              >
                Apply Now
              </Button>
              <Button
                bg="white"
                color="black"
                border="2px solid black"
                px={{ base: 6, md: 8 }}
                py={{ base: 2, md: 2 }}
                fontSize={{ base: "sm", md: "sm" }}
                fontWeight="600"
                borderRadius="6px"
                _hover={{ bg: "gray.50" }}
              >
                Contact Us
              </Button>
            </HStack>
          </VStack>

          {/* Video Section */}
          <Box
            position="relative"
            backgroundImage="url('/images/about-page-video-background-768x293.webp')"
            backgroundSize="cover"
            backgroundPosition="center"
            borderRadius="12px"
            overflow="hidden"
            h="300px"
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            _hover={{ opacity: 0.9 }}
            my="20"
            onClick={() => setIsVideoOpen(true)}
          >
            {/* Play Button */}
            <Box
              w="60px"
              h="60px"
              borderRadius="50%"
              bg="white"
              display="flex"
              alignItems="center"
              justifyContent="center"
              boxShadow="0 4px 15px rgba(0,0,0,0.2)"
              _hover={{ transform: "scale(1.1)" }}
              transition="transform 0.3s ease"
            >
              <Box w="0" h="0" borderStyle="solid" borderWidth="8px 0 8px 14px" borderColor="transparent transparent transparent #633af3" />
            </Box>
          </Box>

          {/* Video Modal */}
          {isVideoOpen && (
            <Box
              position="fixed"
              top="0"
              left="0"
              right="0"
              bottom="0"
              bg="rgba(0,0,0,0.8)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              zIndex="999"
              onClick={() => setIsVideoOpen(false)}
            >
              <Box
                position="relative"
                w={{ base: "90%", md: "70%" }}
                maxW="900px"
                aspectRatio="16/9"
                onClick={(e) => e.stopPropagation()}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/n9YqRPv-ulM?autoplay=1"
                  title="YouTube video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ borderRadius: "8px" }}
                />
                <Box
                  position="absolute"
                  top="-40px"
                  right="0"
                  color="white"
                  cursor="pointer"
                  fontSize="24px"
                  onClick={() => setIsVideoOpen(false)}
                >
                  ✕
                </Box>
              </Box>
            </Box>
          )}

          {/* Brands Section */}
          <Box py="20" borderTop="1px solid #e0e0e0">
            <VStack gap="8">
              <Heading fontSize="xl" fontWeight="600" color="black">
                Trusted by leading brands
              </Heading>
              <HStack gap="12" justify="center" flexWrap="wrap" w="full" py="8">
                {[
                  { name: "Apple", logo: "/images/brand-1.webp" },
                  { name: "ROG", logo: "/images/brand-2.webp" },
                  { name: "VIVE", logo: "/images/brand-3.webp" },
                  { name: "Oculus", logo: "/images/brand-4.webp" },
                  { name: "ASUS", logo: "/images/brand-5.webp" },
                  { name: "NZXT", logo: "/images/brand-6.webp" }
                ].map((brand) => (
                  <Box key={brand.name} opacity="0.6" _hover={{ opacity: 1 }} transition="opacity 0.3s ease" cursor="pointer" h="60px" display="flex" alignItems="center">
                    <Image src={brand.logo} alt={brand.name} h="full" maxW="120px" objectFit="contain" />
                  </Box>
                ))}
              </HStack>
            </VStack>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
