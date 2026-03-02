import { Box, Container, Flex, Heading, Text, SimpleGrid, VStack, Image, Button, Stack, chakra } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { Footer } from "@components/shared/Footer";

const ChakraRouterLink = chakra(RouterLink);
const blogPosts = [
    {
        id: "blog-1",
        title: "Amet Commodo Nulla Facilisi Vehicula Ipsum",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-5.webp",
        category: "USEFUL",
    },
    {
        id: "blog-2",
        title: "Urnaneque Viverra Justo Ultrices Sapieneget",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-4-600x498.webp",
        category: "GADGETS",
    },
    {
        id: "blog-3",
        title: "Tristique Magna Amet Purus Gravida Quisblandit",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-6.webp",
        category: "EXPIRIENCE",
    },
    {
        id: "blog-4",
        title: "Massa Ultricies Hendrerit Dolor Magna",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-3.webp",
        category: "MEDIA",
    },
    {
        id: "blog-5",
        title: "Consequat Mauris Nunc Congue Quisque",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-2-768x637.webp",
        category: "GAMING",
    },
    {
        id: "blog-6",
        title: "Fermentum Faucibus Ornare Quam Viverra",
        excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do...",
        image: "/images/article-image-1-768x637.webp",
        category: "GADGETS",
    },
];

const BlogPage = () => {
    return (
        <Box bg="white" minH="100vh">
            {/* Dark Sub-Header */}
            <Box bg="#0b0e11" pt="56" pb="28" color="white" textAlign="center">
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
                                BLOG
                            </Text>
                        </Flex>
                        <Heading as="h1" fontSize={{ base: "3xl", md: "64px" }} fontWeight="800" color="white">
                            Blog
                        </Heading>
                    </VStack>
                </Container>
            </Box>

            {/* Blog Grid - match Latest News styling */}
            <Box as="section" bg="gray.50" py="20">
                <Container maxW="1200px">
                    
                <SimpleGrid columns={{ base: 1, md: 3 }} gap="8">
                    {blogPosts.map((post) => (
                        <Box
                            key={post.id}
                            role="group"
                            cursor="pointer"
                            bg="white"
                            borderRadius="6px"
                            overflow="hidden"
                            transition="all 0.3s"
                            _hover={{ boxShadow: "0 20px 40px rgba(0,0,0,0.04)" }}
                        >
                            {/* Blog Image */}
                            <Box overflow="hidden" h="280px" mb="6">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    w="full"
                                    h="full"
                                    objectFit="cover"
                                    transition="transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                                    _hover={{ transform: "scale(1.10)" }}
                                />
                            </Box>

                            {/* Blog Content */}
                            <VStack align="flex-start" gap="6" px="8" pb="8">
                                <Stack gap="2">
                                    <Text
                                        fontSize="12px"
                                        fontWeight="490"
                                        color="gray.600"
                                        letterSpacing="wider"
                                        textTransform="uppercase"
                                    >
                                        {post.category}
                                    </Text>
                                    <Heading
                                        as="h3"
                                        fontSize="20px"
                                        fontWeight="650"
                                        lineHeight="1.3"
                                        color="black"
                                        _hover={{ color: "#633af3" }}
                                    >
                                        {post.title}
                                    </Heading>
                                </Stack>

                                <Text color="gray.500" fontSize="15px" lineHeight="1.6">
                                    {post.excerpt}
                                </Text>

                                <Button
                                    bg="#f1f3f5"
                                    color="black"
                                    px="6"
                                    h="10"
                                    fontSize="sm"
                                    fontWeight="450"
                                    borderRadius="3"
                                    mt="6"
                                    _hover={{ bg: "#633af3", color: "white" }}
                                >
                                    Read More
                                </Button>
                            </VStack>
                        </Box>
                    ))}
                </SimpleGrid>
                </Container>
            </Box>

            <Footer />
        </Box>
    );
};

export default BlogPage;
