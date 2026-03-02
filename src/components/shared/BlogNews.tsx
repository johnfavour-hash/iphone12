import { Box, Container, VStack, Text, Image, Button, Heading, Stack } from "@chakra-ui/react";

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
];

export const BlogNews = () => {
  return (
    <Box
      as="section"
      id="blog-news"
      py="20"
      bg="gray.50"
    >
      <Container maxW="1200px">
        {/* Section Header */}
        <Flex justify="space-between" align="flex-end" mb="12">
          <Box>
            <Heading
              as="h2"
              fontSize="3xl"
              fontWeight="650"
              color="black"
              mb="5"
            >
              Latest News
            </Heading>
            <Text color="gray.400" fontSize="sm" fontWeight="420">
              Feugiat pretium nibh ipsum consequat commodo.
            </Text>
          </Box>
          <Button
            bg="#f1f3f5"
            color="black"
            _hover={{ bg: "#633af3", color: "white" }}
            px="8"
            h="12"
            fontSize="md"
            fontWeight="500"
            borderRadius="8px"
            transition="all 0.2s"
          >
            View All
          </Button>
        </Flex>

        {/* Blog Posts Grid */}
        <SimpleGrid
          columns={{ base: 1, md: 3 }}
          gap="8"
        >
          {blogPosts.map((post) => (
            <Box
              key={post.id}
              role="group"
              cursor="pointer"
              bg="white"
              borderRadius="6px"
              overflow="hidden"
              transition="all 0.3s"
              _hover={{
                boxShadow: "0 20px 40px rgba(0,0,0,0.04)",

              }}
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

                <Text
                  color="gray.500"
                  fontSize="15px"
                  lineHeight="1.6"
                >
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
  );
};

import { Flex, SimpleGrid } from "@chakra-ui/react";
