import { Box, Container, Flex, Heading, Text, SimpleGrid, VStack, HStack, Input, Textarea, Button, chakra } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { Footer } from "@components/shared/Footer";
import { FeaturedProducts } from "@components/shared/FeaturedProducts";
import { NewsletterCTA } from "@components/shared/NewsletterCTA";
import type { LucideIcon } from "lucide-react";
import { MapPin, Phone, Mail } from "lucide-react";

const ChakraRouterLink = chakra(RouterLink);
const ChakraIframe = chakra("iframe");

const ContactPage = () => {
    return (
        <Box bg="white" minH="100vh">
            {/* Dark Header Section */}
            <Box bg="#0a0a0a" pt={{ base: "40", md: "56" }} pb={{ base: "24", md: "36" }} color="white" textAlign="center">
                <Container maxW="1200px">
                    <VStack gap="6">
                        <Flex
                            align="center"
                            gap="2"
                            fontSize="10px"
                            fontWeight="800"
                            letterSpacing="0.2em"
                            textTransform="uppercase"
                            opacity="0.6"
                        >
                            <ChakraRouterLink to="/" _hover={{ opacity: 1, textDecoration: "none" }}>
                                HOME
                            </ChakraRouterLink>
                            <Text>/</Text>
                            <Text color="white" opacity="1">
                                CONTACT US
                            </Text>
                        </Flex>
                        <Heading as="h1" fontSize={{ base: "3xl", md: "64px" }} fontWeight="800" color="white">
                            Contact Us
                        </Heading>
                    </VStack>
                </Container>
            </Box>

            {/* Info Cards Section - Overlapping */}
            <Container maxW="1300px" mt={{ base: "-10", md: "-20" }} position="relative" zIndex="10">
                <Box
                    bg="white"
                    borderRadius="12px"
                    boxShadow="0 20px 60px rgba(0,0,0,0.08)"
                    border="1px solid"
                    borderColor="rgba(0,0,0,0.04)"
                    px={{ base: 8, md: 12 }}
                    py={{ base: 18, md: 16 }}
                >
                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={{ base: 9, md: 13 }}>
                        <InfoCard
                            icon={MapPin}
                            title="Physical Address"
                            lines={["354 North Cardinal St.", "Dorchester Center, MA 02124"]}
                        />
                        <InfoCard
                            icon={Phone}
                            title="Phone Numbers"
                            lines={["1-800-123-4567", "1-800-123-4568"]}
                        />
                        <InfoCard
                            icon={Mail}
                            title="Email Address"
                            lines={["info@company.com", "contact@company.com"]}
                        />
                    </SimpleGrid>
                </Box>
            </Container>

            {/* Map and Form Section */}
            <Container maxW="1200px" py="32">
                <SimpleGrid columns={{ base: 1, lg: 2 }} gap="16" alignItems="stretch">
                    {/* Map */}
                    <Box borderRadius="24px" overflow="hidden" h={{ base: "320px", lg: "full" }}>
                        <ChakraIframe
                            title="Location Map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15442.27552033!2d121.0425785!3d14.62369!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b7965457ef6d%3A0xc3f6e1858a8a4f02!2sQuezon%20City!5e0!3m2!1sen!2sph!4v1672345678901!5m2!1sen!2sph"
                            w="full"
                            h="full"
                            border="0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </Box>

                    {/* Form */}
                    <VStack align="flex-start" gap="8" h="full">
                        <Box>
                            <Heading as="h2" fontSize="4xl" fontWeight="800" color="black" mb="3">
                                Send us a message
                            </Heading>
                            <Text color="gray.600" fontSize="md" lineHeight="1.8">
                                Maecenas tristique nunc pulvinar sapien et ligula ullamcorper malesuada fames ac ante ipsum primis in faucibus. Maecenas sed erat purus praesent elementum.
                            </Text>
                        </Box>

                        <SimpleGrid columns={{ base: 1, md: 2 }} w="full" gap="4">
                            <HInput placeholder="First Name *" />
                            <HInput placeholder="Last Name *" />
                            <HInput placeholder="Your Email *" />
                            <HInput placeholder="Your Phone Number" />
                            <Box gridColumn={{ md: "span 2" }}>
                                <HInput placeholder="Subject *" />
                            </Box>
                            <Box gridColumn={{ md: "span 2" }}>
                                <Textarea
                                    placeholder="Message *"
                                    size="lg"
                                    borderRadius="12px"
                                    border="1px solid"
                                    borderColor="gray.200"
                                    bg="white"
                                    _placeholder={{ color: "gray.400", fontSize: "14px" }}
                                    _focus={{ borderColor: "black", bg: "white", boxShadow: "none" }}
                                    h="260px"
                                    p="4"
                                />
                            </Box>
                        </SimpleGrid>

                        <Button
                            bg="#f1f3f5"
                            color="black"
                            px="8"
                            h="12"
                            fontSize="14px"
                            fontWeight="500"
                            borderRadius="8px"
                            _hover={{ bg: "#633af3", color: "white" }}
                            transition="all 0.2s"
                        >
                            Send Message
                        </Button>
                    </VStack>
                </SimpleGrid>
            </Container>

            <FeaturedProducts />
            <NewsletterCTA />
            <Footer />
        </Box>
    );
};

const InfoCard = ({ icon: IconComponent, title, lines }: { icon: LucideIcon, title: string, lines: string[] }) => (
    <HStack gap="6" align="flex-start">
        <Box color="#633af3" pt="1">
            <IconComponent size={24} />
        </Box>
        <VStack align="flex-start" gap="7">
            <Text fontWeight="800" fontSize="16px" color="black">{title}</Text>
            <VStack align="flex-start" gap="0">
                {lines.map((line, i) => (
                    <Text key={i} color="gray.500" fontSize="13px" lineHeight="1.9" fontWeight="500">{line}</Text>
                ))}
            </VStack>
        </VStack>
    </HStack>
)

const HInput = ({ placeholder }: { placeholder: string }) => (
    <Input
        placeholder={placeholder}
        size="lg"
        borderRadius="12px"
        border="1px solid"
        borderColor="gray.200"
        bg="white"
        _placeholder={{ color: "gray.400", fontSize: "14px" }}
        _focus={{ borderColor: "black", bg: "white", boxShadow: "none" }}
        h="56px"
        px="4"
    />
)

export default ContactPage;
