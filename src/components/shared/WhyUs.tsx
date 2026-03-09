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
                            cursor="default"
                            role="group"
                            _hover={{
                                bg: "#633af3",
                                "& h3, & div": {
                                    color: "white !important",
                                    bg: (theme) => theme.colors.transparent, // specifically for the accent box bg
                                }
                            }}
                        >
                            <Stack gap="3">
                                <Heading
                                    as="h3"
                                    fontSize="md"
                                    fontWeight="620"
                                    color="black"
                                    _groupHover={{ color: "white !important" }}
                                >
                                    {f.rank} {f.title}
                                </Heading>

                                {/* Accent line */}
                                <Box
                                    w="26px"
                                    h="1.7px"
                                    bg="gray.200"
                                    borderRadius="full"
                                    _groupHover={{ bg: "gray.210" }}
                                />

                                <Text
                                    fontSize="sm"
                                    color="gray.400"
                                    lineHeight="2.2"
                                    _groupHover={{ color: "white !important" }}
                                >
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
