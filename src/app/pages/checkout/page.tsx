import { Box, Container, SimpleGrid, VStack, HStack, Heading, Text, Input, Textarea, Button, chakra } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useUIStore } from "@stores/ui.store";
import { useCartStore } from "@stores/cart.store";
import { getNames } from "country-list";
import { Bell } from "lucide-react";

export default function CheckoutPage() {
    const { setHeaderVariant } = useUIStore();
    const items = useCartStore((s) => s.items);
    const subtotal = items.reduce((sum, it) => sum + (it.price || 0) * it.qty, 0);

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        company: "",
        country: "United States",
        street1: "",
        street2: "",
        city: "",
        state: "",
        zip: "",
        phone: "",
        email: "",
        notes: ""
    });

    const [errors, setErrors] = useState<string[]>([]);

    useEffect(() => {
        setHeaderVariant("dark");
        return () => setHeaderVariant("light");
    }, [setHeaderVariant]);

    const handleOrder = () => {
        const newErrors: string[] = [];
        if (!form.firstName.trim()) newErrors.push("Billing First name is a required field.");
        if (!form.lastName.trim()) newErrors.push("Billing Last name is a required field.");
        if (!form.street1.trim()) newErrors.push("Billing Street address is a required field.");
        if (!form.city.trim()) newErrors.push("Billing Town / City is a required field.");
        if (!form.state.trim()) newErrors.push("Billing State is a required field.");
        if (!form.phone.trim()) newErrors.push("Billing Phone is a required field.");
        if (!form.email.trim()) newErrors.push("Billing Email address is a required field.");

        newErrors.push("Invalid payment method.");

        setErrors(newErrors);

        if (newErrors.length > 0) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <Box bg="white" color="black" minH="100vh" pt="40" pb="24">
            <Container maxW="1200px">
                <Heading as="h1" fontSize="42px" fontWeight="600" mb={errors.length > 0 ? "8" : "12"} letterSpacing="-0.02em">Checkout</Heading>

                {errors.length > 0 && (
                    <Box bg="#e65a6a" color="white" p="6" borderRadius="15px" mb="10" borderTop="3px solid #d24e5b">
                        <HStack align="flex-start" gap="4">
                            <Box pt="1">
                                <Bell size={20} strokeWidth={2} />
                            </Box>
                            <VStack align="flex-start" gap="2" w="full">
                                {errors.map((err, idx) => {
                                    const parts = err.split(" is a required field.");
                                    if (parts.length > 1) {
                                        return (
                                            <Text key={idx} fontSize="15px">
                                                <Text as="span" fontWeight="700">{parts[0]}</Text> is a required field.
                                            </Text>
                                        );
                                    }
                                    return <Text key={idx} fontSize="15px">{err}</Text>;
                                })}
                            </VStack>
                        </HStack>
                    </Box>
                )}

                <SimpleGrid columns={{ base: 1, lg: 12 }} gap={{ base: 12, lg: 20 }} alignItems="flex-start">
                    {/* LEFT COLUMN: Billing Details */}
                    <VStack align="flex-start" gap="8" gridColumn={{ lg: "span 7" }}>
                        <Heading as="h2" fontSize="18px" fontWeight="600">Billing details</Heading>
                        <VStack align="flex-start" gap="5" w="full">
                            {/* Name Row */}
                            <HStack gap="4" w="full">
                                <VStack align="flex-start" gap="2" w="full">
                                    <Text fontSize="13px" fontWeight="700">First name <Text as="span" color="red.500">*</Text></Text>
                                    <Input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} _focus={{ borderColor: "black" }} />
                                </VStack>
                                <VStack align="flex-start" gap="2" w="full">
                                    <Text fontSize="13px" fontWeight="700">Last name <Text as="span" color="red.500">*</Text></Text>
                                    <Input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} _focus={{ borderColor: "black" }} />
                                </VStack>
                            </HStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">Company name (optional)</Text>
                                <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text as="label" htmlFor="country" fontSize="13px" fontWeight="700">Country / Region <Text as="span" color="red.500">*</Text></Text>
                                <chakra.select id="country" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} title="Country or Region" aria-label="Country or Region" w="full" h="50px" px="3" borderRadius="4px" border="1px solid #eee" fontWeight="600" fontSize="14px" color="black" bg="white">
                                    {getNames().map((country) => (
                                        <option key={country} value={country}>
                                            {country}
                                        </option>
                                    ))}
                                </chakra.select>
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">Street address <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.street1} onChange={(e) => setForm({ ...form, street1: e.target.value })} placeholder="House number and street name" h="50px" borderRadius="4px" borderColor="#eee" mb="2" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                <Input value={form.street2} onChange={(e) => setForm({ ...form, street2: e.target.value })} placeholder="Apartment, suite, unit, etc. (optional)" h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">Town / City <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">State / County / Province <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">ZIP Code <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">Phone <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            <VStack align="flex-start" gap="2" w="full">
                                <Text fontSize="13px" fontWeight="700">Email address <Text as="span" color="red.500">*</Text></Text>
                                <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" h="50px" borderRadius="4px" borderColor="#eee" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                            </VStack>
                            {/* Additional Info Section */}
                            <VStack align="flex-start" gap="4" w="full" pt="6">
                                <Heading as="h2" fontSize="18px" fontWeight="700">Additional information</Heading>
                                <VStack align="flex-start" gap="2" w="full">
                                    <Text fontSize="13px" fontWeight="700">Order notes (optional)</Text>
                                    <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes about your order, e.g. special notes for delivery." h="150px" borderRadius="4px" borderColor="#eee" p="4" color="black" bg="white" _placeholder={{ color: "gray.500" }} />
                                </VStack>
                            </VStack>
                        </VStack>
                    </VStack>
                    {/* RIGHT COLUMN: Your Order Summary */}
                    <VStack align="flex-start" gap="6" gridColumn={{ lg: "span 5" }} position="sticky" top="32">
                        <Box border="2px solid #f6f7f9" borderRadius="4px" p="8" w="full">
                            <Heading as="h3" fontSize="18px" fontWeight="700" mb="8">Your order</Heading>
                            {/* Table Header */}
                            <HStack justify="space-between" pb="4" borderBottom="1px solid #eee">
                                <Text fontSize="12px" fontWeight="800" color="black" letterSpacing="0.05em">PRODUCT</Text>
                                <Text fontSize="12px" fontWeight="800" color="black" letterSpacing="0.05em">SUBTOTAL</Text>
                            </HStack>
                            {/* Items */}
                            {items.map((it) => (
                                <HStack key={it.id} justify="space-between" py="5" borderBottom="1px solid #f1f1f1">
                                    <Text color="#666" fontSize="14px" fontWeight="500">
                                        {it.name} <Text as="span" fontWeight="700" color="black">× {it.qty}</Text>
                                    </Text>
                                    <Text fontWeight="700" color="black" fontSize="14px">${((it.price || 0) * it.qty).toFixed(2)}</Text>
                                </HStack>
                            ))}
                            <HStack justify="space-between" py="5" borderBottom="1px solid #f1f1f1">
                                <Text color="black" fontSize="14px" fontWeight="700">Subtotal</Text>
                                <Text fontWeight="700" color="black" fontSize="14px">${subtotal.toFixed(2)}</Text>
                            </HStack>
                            <HStack justify="space-between" py="5">
                                <Text color="black" fontSize="14px" fontWeight="700">Total</Text>
                                <Text fontWeight="800" color="black" fontSize="18px">${subtotal.toFixed(2)}</Text>
                            </HStack>
                            {/* Notice Box */}
                            <Box my="6" bg="#f6f7f9" color="#666" p="6" borderRadius="4px" fontSize="13px" lineHeight="1.6" borderLeft="4px solid #0b0e11">
                                Sorry, it seems that there are no available payment methods. Please contact us if you require assistance.
                            </Box>
                            <Text fontSize="11px" color="#999" mb="6" lineHeight="1.5">
                                Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                            </Text>
                            <Button
                                onClick={handleOrder}
                                w="full"
                                h="55px"
                                bg="#f1f3f5"
                                color="black"
                                fontSize="12px"
                                fontWeight="800"
                                borderRadius="4px"
                                textTransform="uppercase"
                                letterSpacing="0.1em"
                                _hover={{ bg: "black", color: "white" }}
                            >
                                Place order
                            </Button>
                        </Box>
                    </VStack>
                </SimpleGrid>
            </Container>
        </Box>
    );
}
