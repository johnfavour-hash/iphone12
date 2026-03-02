import { Box, Container, VStack, HStack, Input, Button, Heading } from "@chakra-ui/react";
import { useState } from "react";
import { toaster } from "../ui/toaster";

export const NewsletterCTA = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toaster.create({
        title: "Invalid email",
        description: "Please enter a valid email address",
        type: "error",
      });
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toaster.create({
        title: "Success!",
        description: "You've been subscribed to our newsletter",
        type: "success",
      });

      setEmail("");
    } catch {
      toaster.create({
        title: "Error",
        description: "Something went wrong. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      as="section"
      id="newsletter-cta"
      py={{ base: "80px", md: "110px" }}
      bg="#1f2937"
      color="white"
    >
      <Container maxW="1200px">
        <VStack gap="10" align="center">
          <Heading
            as="h2"
            fontSize={{ base: "32px", md: "42px" }}
            fontWeight="670"
            lineHeight="1.2"
            textAlign="center"
            letterSpacing="-0.02em"
          >
            Don't Miss Our News
          </Heading>

          <Box as="form" onSubmit={handleSubscribe} w="full" maxW="640px" mt="2">
            <Box display={{ base: "flex", md: "block" }} flexDirection="column" gap="3">
              <Input
                type="email"
                placeholder="Your Email Address *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                bg="black"
                border="none"
                h={{ base: 12, md: 14 }}
                px={{ base: 4, md: 6 }}
                fontSize={{ base: "14px", md: "15px" }}
                fontWeight="500"
                borderRadius="4px"
                _placeholder={{ color: "gray.400" }}
                _focus={{ boxShadow: "none" }}
              />
              <Button
                type="submit"
                loading={loading}
                bg="#6366f1"
                color="white"
                _hover={{ bg: "#4f46e5" }}
                px={{ base: 6, md: 10 }}
                h={{ base: 12, md: 14 }}
                fontWeight="800"
                fontSize={{ base: "xs", md: "xs" }}
                letterSpacing="0.1em"
                textTransform="uppercase"
                borderRadius="4px"
                w={{ base: "full", md: "auto" }}
              >
                SUBSCRIBE
              </Button>
            </Box>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
};
