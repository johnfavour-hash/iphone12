import { Box, Container, SimpleGrid, VStack, Heading, Text, Button, Circle } from "@chakra-ui/react";
import { BadgePercent, Smile, Star } from "lucide-react";


const highlights = [
    {
        icon: BadgePercent,
        title: "Special Offers",
        desc: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt labore dolore magna aliqua.",
        iconBg: "gray.900",
    },
    {
        icon: Smile,
        title: "Amazing Events",
        desc: "Massa tincidunt nunc pulvinar sapien et ligula ullamcorper blandit turpis cursus commodo sed egestas egestas.",
        iconBg: "gray.900",

    },
    {
        icon: Star,
        title: "Human Reviews",
        desc: "Ullamcorper malesuada proin libero nunc consequat interdum varius consequat mauris nunc congue nisi vitae.",
        iconBg: "gray.900",
    },
];

export const HighlightsSection = () => {
    return (
        <Box as="section" bg="white" py="20">
            <Container maxW="1200px">
                <SimpleGrid columns={{ base: 1, md: 3 }} gap="8">
                    {highlights.map((item, index) => (
                        <Box
                            key={index}
                            bg="white"
                            p="10"
                            borderRadius="24px"
                            border="1px solid"
                            borderColor="gray.50"
                            _hover={{
                                boxShadow: "0 20px 40px rgba(0,0,0,0.04)",
                            }}
                            transition="none !important"

                        >
                            <VStack align="flex-start" gap="8">
                                <Circle
                                    size="64px"
                                    bg={item.iconBg}
                                    color="white"
                                    cursor="pointer"

                                    _hover={{ bg: "#633af3" }}
                                    transition="none !important"
                                >
                                    <item.icon size={28} />
                                </Circle>

                                <VStack align="flex-start" gap="4">
                                    <Heading as="h3" fontSize="24px" fontWeight="450" color="black">
                                        {item.title}
                                    </Heading>
                                    <Text color="black" fontSize="16px" lineHeight="1.6" fontWeight="390">
                                        {item.desc}
                                    </Text>
                                </VStack>

                                <Button
                                    bg="gray.50"
                                    color="black"
                                    px="4"
                                    h="13"
                                    fontSize="md"
                                    fontWeight="450"
                                    borderRadius="8px"
                                    _hover={{ bg: "#633af3", color: "white" }}
                                    transition="none !important"
                                >
                                    Learn More
                                </Button>
                            </VStack>
                        </Box>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
};
