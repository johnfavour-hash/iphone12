import { Box, Button, Container, Flex, HStack, Heading, Stack, Text } from "@chakra-ui/react";
import { CirclePlay, Truck, RotateCcw, Headphones, ShieldCheck } from 'lucide-react';

export const HeroSection = () => {
    return (
        <Box
            as="section"
            bg="#0f1115"
            h="30vh"
            minH="750px"
            position="relative"
            backgroundImage="url('/images/home-hero-image.jpg')"
            backgroundRepeat="no-repeat"
            backgroundPosition="right center"
            backgroundSize="contain"
        >
            <Container maxW="1300px" h="100%" position="relative">
                <Flex h="100%" align="center">
                    {/* Content Left */}
                    <Stack gap="6" zIndex="2" mb="20">
                        <Stack gap="0">
                            <Text color="white" opacity={0.6} fontWeight="700" fontSize="xs">
                                From $999
                            </Text>
                            <Heading
                                as="h1"
                                fontSize={{ base: "48px", md: "72px" }}
                                fontWeight="800"
                                color="white"
                                lineHeight="1"
                                letterSpacing="-0.03em"
                            >
                                iPhone 12 Pro
                            </Heading>
                        </Stack>

                        <HStack gap="6">
                            <Button
                                bg="white"
                                color="black"
                                px="10"
                                h="12"
                                fontSize="xs"
                                fontWeight="800"
                                borderRadius="2px"
                                _hover={{ bg: "gray.100" }}
                            >
                                Buy Now
                            </Button>
                            <HStack gap="2" cursor="pointer" color="white" opacity={0.8} _hover={{ opacity: 1 }}>
                                <CirclePlay size={20} strokeWidth={1.5} />
                                <Text fontSize="xs" fontWeight="800">Watch Video</Text>
                            </HStack>
                        </HStack>
                    </Stack>
                </Flex>

                {/* The ONLY Feature Bar - Floating at the very bottom transition */}
                <Box
                    position="absolute"
                    bottom="60px"
                    left="50%"
                    transform="translateX(-50%)"
                    w="full"
                    maxW="1140px"
                    bg="rgba(255,255,255,0.04)"
                    className="backdrop-blur-2xl"
                    borderRadius="20px"
                    py="8"
                    px="12"
                    border="1px solid rgba(255,255,255,0.1)"
                    boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                    zIndex="20" // Higher z-index ensures it stays on top of the next section
                >
                    <Flex justify="space-between" align="center">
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
            <Text color="white" fontWeight="800" fontSize="13px" lineHeight="1.2">{title}</Text>
            <Text color="white" opacity={0.4} fontSize="10px" fontWeight="600">{desc}</Text>
        </Stack>
    </HStack>
);