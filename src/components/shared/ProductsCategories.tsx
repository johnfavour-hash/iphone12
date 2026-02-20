import { Box, Container, Heading, Text, SimpleGrid, Image, Flex } from "@chakra-ui/react";

export const TopCategories = () => {
  return (
    <Box as="section" bg="white" py="28">
      <Container maxW="1200px">
        {/* Section Header */}

        {/* Bento Grid Layout */}
        <SimpleGrid
          columns={{ base: 1, md: 4 }}
          gap="8"
          templateRows={{ md: "repeat(2, 260px)" }}
        >
          {/* Large Card: Laptops */}
          <CategoryCard
            gridArea={{ md: "1 / 1 / 6 / 3" }}
            title="Laptops"
            count="245"
            image="/images/category-laptops.webp"
            imgSize="90%"
            imgJustify="flex-start"
          />

          {/* Drones */}
          <CategoryCard
            gridArea={{ md: "1 / 3 / 2 / 9" }}
            title="Drones"
            count="28"
            image="/images/category-drones-2.webp"
            isHorizontal
            // imgJustify="flex-end"
          />

          {/* Smartphones */}
          <CategoryCard
            gridArea={{ md: "2 / 3 / 6 / 4" }}
            title="Smartphones"
            count="273"
            image="/images/category-phones.webp"
          />

          {/* Gaming */}
          <CategoryCard
            gridArea={{ md: "2 / 4 / 6 / 9" }}
            title="Gaming"
            count="25"
            image="/images/category-gaming.webp"
            imgJustify="flex-end"
          />
        </SimpleGrid>
      </Container>
    </Box>
  );
};

const CategoryCard = ({
  title,
  count,
  image,
  gridArea,
  isHorizontal = false,
  imgSize = "70%",
  imgJustify = "center",
}: {
  title: string;
  count: string;
  image: string;
  gridArea?: object;
  isHorizontal?: boolean;
  imgSize?: string;
  imgJustify?: string;
}) => {
  return (
    <Box
      gridArea={gridArea}
      bg="#f8f9fa"
      borderRadius="24px"
      p="8"
      position="relative"
      overflow="hidden"
      transition="all 0.3s"
      cursor="pointer"
      role="group"
      _hover={{ transform: "translateY(-5px)", boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}
    >
      <Flex direction="column" h="full" justify="space-between">
        <Box zIndex="2" position="relative">
          <Heading fontSize="xl" fontWeight="800" color="black">
            {title}
          </Heading>
          <Text fontSize="xs" fontWeight="700" color="gray.400" mt="1">
            {count} Products
          </Text>
        </Box>

        <Flex
          justify={imgJustify}
          align="center"
          h="full"
          w="full"
          position={isHorizontal ? "absolute" : "relative"}
          right={isHorizontal ? "-10%" : "0"}
          bottom={isHorizontal ? "0" : "auto"}
        >
          <Image
            src={image}
            alt={title}
            maxW={imgSize}
            objectFit="contain"
            transition="transform 0.5s"
            _groupHover={{ transform: "scale(1.1)" }}
          />
        </Flex>
      </Flex>
    </Box>
  );
};
