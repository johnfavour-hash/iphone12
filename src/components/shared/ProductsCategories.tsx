import { Box, Container, Heading, Text, SimpleGrid, Image, Flex, type SystemStyleObject } from "@chakra-ui/react";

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
            _hover={{ bg: "#ffc34d" }}
          />

          {/* Drones */}
          <CategoryCard
            gridArea={{ md: "1 / 3 / 2 / 9" }}
            title="Drones"
            count="28"
            image="/images/category-drones-2.webp"
            imgAlign="center"
            imgLeft="2%"
            isHorizontal
            _hover={{ bg: "#633af3" }}
          // imgJustify="flex-end"
          />

          {/* Smartphones */}
          <CategoryCard
            gridArea={{ md: "2 / 3 / 6 / 4" }}
            title="Smartphones"
            count="273"
            image="/images/category-phones.webp"
            imgSize="80%"
            imgAlign="flex-end"
            imgBottom="-3%"
            _hover={{ bg: "#148a7b" }}
          />

          {/* Gaming */}
          <CategoryCard
            gridArea={{ md: "2 / 4 / 6 / 9" }}
            title="Gaming"
            count="25"
            image="/images/category-gaming.webp"
            imgSize="50%"
            imgJustify="flex-end"
            imgAlign="flex-end"
            imgRight="-15%"
            imgBottom="2%"
            _hover={{ bg: "#2d2d2d" }}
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
  imgHeight,
  imgJustify = "center",
  imgAlign = "center",
  imgBottom,
  imgRight,
  imgLeft,
  _hover: customHover = {},
}: {
  title: string;
  count: string;
  image: string;
  gridArea?: object;
  isHorizontal?: boolean;
  imgSize?: string;
  imgHeight?: string;
  imgJustify?: string;
  imgAlign?: string;
  imgBottom?: string;
  imgRight?: string;
  imgLeft?: string;
  _hover?: SystemStyleObject;
}) => {
  return (
    <Box
      gridArea={gridArea}
      bg="#f8f9fa"
      borderRadius="24px"
      p="8"
      position="relative"
      overflow="hidden"
      cursor="pointer"
      role="group"
      transition="none !important"
      _hover={{
        boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
        "& h2": {
          color: "white",
        },
        "& p": {
          color: "gray.50",
        },
        ...customHover,
      }}
    >
      <Flex direction="column" h="full" justify="space-between">
        <Box zIndex="2" position="relative">
          <Heading
            fontSize="xl"
            fontWeight="800"
            color="black"
            _groupHover={{ color: "white !important" }}
          >
            {title}
          </Heading>
          <Text
            fontSize="xs"
            fontWeight="400"
            color="gray.400"
            mt="1"
            _groupHover={{ color: "gray.300" }}
          >
            {count}
          </Text>
        </Box>

        <Flex
          justify={imgJustify}
          align={imgAlign}
          h="full"
          w="full"
          position="absolute"
          left={imgLeft || (isHorizontal ? "auto" : "0")}
          right={imgRight || (isHorizontal ? "-10%" : "0")}
          bottom={imgBottom || (isHorizontal ? "0" : "auto")}
          pointerEvents="none"

        >
          <Image
            src={image}
            alt={title}
            maxW={imgSize}
            h={imgHeight}
            objectFit="contain"
            transition="none"

          />
        </Flex>
      </Flex>
    </Box>
  );
};
