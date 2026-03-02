import { Box, Button, Container, Flex, HStack, Heading, Stack, Text } from "@chakra-ui/react";
import { CirclePlay, Truck, RotateCcw, Headphones, ShieldCheck } from 'lucide-react';

export const HeroSection = () => {
    return (
        <Box
            as="section"
            bg="#111518"
            minH={{ base: "600px", md: "750px" }}
            position="relative"
            backgroundImage="url('/images/home-hero-image.jpg')"
            backgroundRepeat="no-repeat"
            backgroundPosition={{ base: "center 120%", md: "80% 300%" }}
            backgroundSize={{ base: "85%", md: "50%" }}
        >
            <Container maxW="1300px" h="100%" position="relative">
                <Flex h="100%" align="center">
                    {/* Content Left */}
                    <Stack gap="10" zIndex="2" mb={{ base: "0", md: "-7" }}>
                        <Stack gap="0">
                            <Text color="white" opacity={0.6} fontWeight="600" fontSize="xl">
                                From $999
                            </Text>
                            <Heading
                                as="h1"
                                fontSize={{ base: "40px", md: "61px" }}
                                fontWeight="650"
                                color="white"
                                lineHeight={{ base: "1.3", md: "2" }}
                                letterSpacing="-0.03em"
                            >
                                iPhone 12 Pro
                            </Heading>
                        </Stack>

                        <HStack gap={{ base: 4, md: 6 }} wrap="wrap">
                            <Button
                                bg="white"
                                color="black"
                                px={{ base: 6, md: 11 }}
                                h={{ base: 12, md: 14 }}
                                fontSize={{ base: "14px", md: "15px" }}
                                fontWeight="600"
                                borderRadius="7px"
                                _hover={{ bg: "gray.100" }}
                            >
                                Buy Now
                            </Button>
                            <HStack gap="2" cursor="pointer" color="gray" opacity={0.8} _hover={{ opacity: 1, color: "white" }}>
                                <CirclePlay size={22} strokeWidth={1.5} />
                                <Text fontSize={{ base: "14px", md: "15px" }} fontWeight="590">Watch Video</Text>
                            </HStack>
                        </HStack>
                    </Stack>
                </Flex>

                {/* The ONLY Feature Bar - Floating at the very bottom transition */}
                <Box
                    position="absolute"
                    bottom={{ base: "24px", md: "60px" }}
                    left="50%"
                    transform="translateX(-50%)"
                    w="full"
                    maxW="1220px"
                    bg="rgba(255,255,255,0.04)"
                    className="backdrop-blur-2xl"
                    borderRadius="20px"
                    py={{ base: 6, md: 11 }}
                    px={{ base: 6, md: 12 }}
                    border="1px solid rgba(255,255,255,0.1)"
                    boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                    zIndex="20"
                >
                    <Flex
                        justify={{ base: "center", md: "space-between" }}
                        align="center"
                        wrap={{ base: "wrap", md: "nowrap" }}
                        gap={{ base: 6, md: 0 }}
                    >
                        <Feature icon={Truck} title="Free Shipping" desc="Free shipping on all US orders" />
                        <Feature icon={RotateCcw} title="100% Money Back" desc="You have 30 days to return" />
                        <Feature icon={Headphones} title="Support 24/7" desc="Contact us 24 hours a day" />
                        <Feature icon={ShieldCheck} title="100% Payment Secure" desc="Your payment are safe with us" />
                    </Flex>
                </Box>
            </Container>
        </Box>
    );
};

const Feature = ({ icon: IconComponent, title, desc }: any) => (
    <HStack gap="4">
        <IconComponent size={28} color="white" strokeWidth={1.2} />
        <Stack gap="0">
            <Text color="white" fontWeight="800" fontSize={{ base: "12px", md: "13px" }} lineHeight="1.2">{title}</Text>
            <Text color="white" opacity={0.4} fontSize={{ base: "10px", md: "10px" }} fontWeight="600">{desc}</Text>
        </Stack>
    </HStack>
);
