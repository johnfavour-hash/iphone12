import {
    Box,
    Container,
    Flex,
    Input,
    Portal,
    HStack,
} from "@chakra-ui/react";
import { Search, X } from "lucide-react";
import { useUIStore } from "@stores/ui.store";
import { useEffect, useRef } from "react";

export const SearchModal = () => {
    const { isSearchOpen, closeSearch } = useUIStore();
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isSearchOpen) {
            document.body.style.overflow = "hidden";
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isSearchOpen]);

    if (!isSearchOpen) return null;

    return (
        <Portal>
            <Box
                position="fixed"
                top="0"
                left="0"
                w="full"
                h="full"
                bg="rgba(10, 10, 10, 0.98)"
                zIndex="2000"
                display="flex"
                alignItems="center"
                justifyContent="center"
                transition="all 0.3s ease"
            >
                {/* Close Button */}
                <Box
                    as="button"
                    position="absolute"
                    top="10"
                    right="10"
                    color="white"
                    onClick={closeSearch}
                    transition="all 0.2s"
                    _hover={{ opacity: 0.8, transform: "scale(1.1)" }}
                    cursor="pointer"
                >
                    <X size={32} strokeWidth={2.5} />
                </Box>

                <Container maxW="1000px">
                    <Flex
                        direction="column"
                        align="center"
                        w="full"
                        position="relative"
                        pb="4"
                        borderBottom="1px solid"
                        borderColor="rgba(255,255,255,0.15)"
                    >
                        <HStack w="full" gap="4">
                            <Input
                                ref={inputRef}
                                placeholder="Search"
                                border="none"
                                outline="none"
                                _focus={{ border: "none", boxShadow: "none", outline: "none" }}
                                fontSize={{ base: "40px", md: "72px" }}
                                fontWeight="800"
                                color="white"
                                _placeholder={{ color: "rgba(255,255,255,0.2)" }}
                                w="full"
                                h="auto"
                                px="0"
                            />
                            <Box
                                bg="#633af3"
                                w={{ base: "50px", md: "80px" }}
                                h={{ base: "50px", md: "80px" }}
                                borderRadius="full"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                cursor="pointer"
                                transition="transform 0.2s"
                                _hover={{ transform: "scale(1.05)" }}
                            >
                                <Search color="white" size={32} />
                            </Box>
                        </HStack>
                    </Flex>
                </Container>
            </Box>
        </Portal>
    );
};
