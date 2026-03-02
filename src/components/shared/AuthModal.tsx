import {
    Box,
    Button,
    Checkbox,
    Flex,
    Input,
    Link,
    Portal,
    Text,
    VStack,
} from "@chakra-ui/react";
import { X } from "lucide-react";
import { useUIStore } from "@stores/ui.store";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PasswordInput } from "@components/ui/password-input";
import { toaster } from "@components/ui/toaster";
import { LoginSchema, type LoginFormData as LoginForm } from "@schemas/auth/login.schema";
import { ForgotSchema, type ForgotFormData as ForgotForm } from "@schemas/auth/forgot.schema";

type AuthView = "login" | "forgot";

export const AuthModal = () => {
    const { isLoginOpen, closeLogin } = useUIStore();
    const [isLoading, setIsLoading] = useState(false);
    const [view, setView] = useState<AuthView>("login");

    // Login Form
    type LoginFormOptional = Omit<LoginForm, "rememberMe"> & { rememberMe?: boolean };
    const loginForm = useForm<LoginFormOptional>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
            rememberMe: false,
        },
    });

    // Forgot Password Form
    const forgotForm = useForm<ForgotForm>({
        resolver: zodResolver(ForgotSchema),
        defaultValues: {
            email: "",
        },
    });

    useEffect(() => {
        if (isLoginOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isLoginOpen]);

    const onLoginSubmit: SubmitHandler<LoginForm> = async (data) => {
        setIsLoading(true);
        console.log("Login attempt:", data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        toaster.create({
            title: "Success",
            description: "You have been logged in successfully.",
            type: "success",
        });
        setIsLoading(false);
        closeLogin();
    };

    const onForgotSubmit: SubmitHandler<ForgotForm> = async (data) => {
        setIsLoading(true);
        console.log("Forgot password attempt:", data);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        toaster.create({
            title: "Email Sent",
            description: "Password reset instructions have been sent.",
            type: "info",
        });
        setIsLoading(false);
        setView("login");
    };

    if (!isLoginOpen) return null;

    return (
        <Portal>
            <Box
                position="fixed"
                top="0"
                left="0"
                w="full"
                h="full"
                bg="rgba(10, 10, 10, 0.8)"
                zIndex="2100"
                display="flex"
                alignItems="center"
                justifyContent="center"
                onClick={closeLogin}
            >
                {/* Close Button on Overlay */}
                <Box
                    as="button"
                    position="absolute"
                    top="10"
                    right="10"
                    color="white"
                    onClick={closeLogin}
                    transition="all 0.2s"
                    _hover={{ opacity: 0.8, transform: "scale(1.1)" }}
                    cursor="pointer"
                >
                    <X size={32} strokeWidth={2.5} />
                </Box>

                <Box
                    bg="white"
                    w={{ base: "90%", md: "520px" }}
                    p="12"
                    borderRadius="4px"
                    onClick={(e) => e.stopPropagation()}
                >
                    {view === "login" ? (
                        <form onSubmit={loginForm.handleSubmit((data) => onLoginSubmit({ ...data, rememberMe: data.rememberMe ?? false } as LoginForm))}>
                            <VStack gap="8" align="stretch">
                                {/* Email Field */}
                                <VStack align="flex-start" gap="2">
                                    <Text fontSize="14px" fontWeight="600" color="gray.600">
                                        Username or Email Address
                                    </Text>
                                    <Input
                                        {...loginForm.register("email")}
                                        variant="outline"
                                        h="54px"
                                        borderRadius="4px"
                                        borderColor="gray.100"
                                        bg="white"
                                        color="black"
                                        _focus={{ borderColor: "black", boxShadow: "none" }}
                                    />
                                    {loginForm.formState.errors.email && (
                                        <Text color="red.500" fontSize="12px">
                                            {loginForm.formState.errors.email.message}
                                        </Text>
                                    )}
                                </VStack>

                                {/* Password Field */}
                                <VStack align="flex-start" gap="2">
                                    <Text fontSize="14px" fontWeight="600" color="gray.600">
                                        Password
                                    </Text>
                                    <PasswordInput
                                        {...loginForm.register("password")}
                                        h="54px"
                                        borderRadius="4px"
                                        borderColor="gray.100"
                                        bg="white"
                                        color="black"
                                        _focus={{ borderColor: "black", boxShadow: "none" }}
                                    />
                                    {loginForm.formState.errors.password && (
                                        <Text color="red.500" fontSize="12px">
                                            {loginForm.formState.errors.password.message}
                                        </Text>
                                    )}
                                </VStack>

                                {/* Options */}
                                <Flex justify="space-between" align="center">
                                    <Checkbox.Root defaultChecked={false}>
                                        <Checkbox.HiddenInput {...loginForm.register("rememberMe")} />
                                        <Checkbox.Control bg="#633af3" borderColor="#633af3">
                                            <Checkbox.Indicator />
                                        </Checkbox.Control>
                                        <Checkbox.Label fontSize="14px" fontWeight="500" color="gray.600">
                                            Remember Me
                                        </Checkbox.Label>
                                    </Checkbox.Root>
                                    <Link
                                        fontSize="14px"
                                        fontWeight="500"
                                        color="gray.600"
                                        _hover={{ color: "black", textDecoration: "none" }}
                                        onClick={() => setView("forgot")}
                                    >
                                        Forgot Password?
                                    </Link>
                                </Flex>

                                <Button
                                    type="submit"
                                    bg="#f1f3f5"
                                    color="black"
                                    h="60px"
                                    fontSize="16px"
                                    fontWeight="700"
                                    borderRadius="4px"
                                    transition="all 0.2s"
                                    _hover={{ bg: "gray.100" }}
                                    loading={isLoading}
                                    loadingText="Logging In..."
                                >
                                    Log In
                                </Button>
                            </VStack>
                        </form>
                    ) : (
                        <form onSubmit={forgotForm.handleSubmit((data) => onForgotSubmit(data as ForgotForm))}>
                            <VStack gap="8" align="stretch">
                                <VStack align="flex-start" gap="2">
                                    <Text fontSize="14px" fontWeight="600" color="gray.600">
                                        Username or Email Address
                                    </Text>
                                    <Input
                                        {...forgotForm.register("email")}
                                        variant="outline"
                                        h="54px"
                                        borderRadius="4px"
                                        borderColor="gray.100"
                                        bg="white"
                                        color="black"
                                        _focus={{ borderColor: "black", boxShadow: "none" }}
                                    />
                                    {forgotForm.formState.errors.email && (
                                        <Text color="red.500" fontSize="12px">
                                            {forgotForm.formState.errors.email.message}
                                        </Text>
                                    )}
                                </VStack>

                                <Button
                                    type="submit"
                                    bg="#f1f3f5"
                                    color="black"
                                    h="60px"
                                    fontSize="16px"
                                    fontWeight="700"
                                    borderRadius="4px"
                                    transition="all 0.2s"
                                    _hover={{ bg: "gray.100" }}
                                    loading={isLoading}
                                    loadingText="Sending Link..."
                                >
                                    Get New Password
                                </Button>

                                <Link
                                    fontSize="14px"
                                    fontWeight="500"
                                    color="gray.400"
                                    textAlign="center"
                                    _hover={{ color: "black", textDecoration: "none" }}
                                    onClick={() => setView("login")}
                                >
                                    ← Back to login
                                </Link>
                            </VStack>
                        </form>
                    )}
                </Box>
            </Box>
        </Portal>
    );
};
