import { Box, Container, SimpleGrid, Heading, Text, Stack } from "@chakra-ui/react";

const features = [
    {
        rank: "#1",
        title: "Hacus Habitasse",
        desc: "Neque egestas odio nisi congue quisque.",
    },
    {
        rank: "#2",
        title: "Natoque Penatibus",
        desc: "Ultrices tincidunt arcu non sodales vestibulum.",
    },
    {
        rank: "#3",
        title: "Tincidunt Ornare",
        desc: "Dignissim diam quis enim lobortis scelerisque.",
    },
    {
        rank: "#4",
        title: "Aliquam Sagittis",
        desc: "Venenatis cras sed felis eget aliquet commodo.",
    },
];

export const WhyUs = () => {
    return (
        <Box as="section" bg="white" py="7">
            <Container maxW="2200px">
                <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap="6">
                    {features.map((f) => (
                        <Box
                            key={f.rank}
                            bg="#f8f9fa"
                            borderRadius="16px"
                            p="8"
                            transition="all 0.3s"
                            cursor="default"
                            _hover={{ boxShadow: "0 12px 30px rgba(0,0,0,0.06)", transform: "translateY(-4px)" }}
                        >
                            <Stack gap="3">
                                <Heading as="h3" fontSize="md" fontWeight="800" color="black">
                                    {f.rank} {f.title}
                                </Heading>

                                {/* Accent line */}
                                <Box w="24px" h="4px" bg="gray.200" borderRadius="full" />

                                <Text fontSize="sm" color="gray.500" lineHeight="2.9">
                                    {f.desc}
                                </Text>
                            </Stack>
                        </Box>
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
};
