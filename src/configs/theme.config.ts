import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
    globalCss: {
        body: {
            backgroundColor: "{colors.bg}",
            color: "{colors.gray.800}",
            _dark: {
                backgroundColor: "{colors.bg.subtle}",
                color: "{colors.white}",
            },
        },
    },
    theme: {
        tokens: {
            colors: {
                accent: {
                    DEFAULT: {
                        value: "#5B38ED", // --theme-palette-color-1
                    },
                    500: {
                        value: "#5B38ED", // --theme-palette-color-1
                    },
                    600: {
                        value: "#4928cf", // --theme-palette-color-2
                    },
                },
                brand: {
                    dark: { value: "#111518" }, // --theme-palette-color-4
                    muted: { value: "#4d5d6d" }, // --theme-palette-color-3
                    border: { value: "#E7EBEE" }, // --theme-palette-color-5
                    soft: { value: "#F3F5F7" }, // --theme-palette-color-6
                }
            },

            fonts: {
                heading: { value: "'Poppins', sans-serif" },
                body: { value: "'Poppins', sans-serif" },
            },
        },
        semanticTokens: {
            colors: {
                accent: {
                    solid: {
                        value: "{colors.accent.600}", // main solid color for buttons, etc.
                    },
                    muted: {
                        value: "{colors.accent.400}", // lighter for hover or subtle accents
                    },
                    subtle: {
                        value: "{colors.accent.100}", // for light backgrounds
                    },
                    contrast: {
                        value: "{colors.accent.50}", // strong contrast areas
                    },
                    fg: {
                        value: "{colors.accent.700}", // text accent color
                    },
                    emphasized: {
                        value: "{colors.accent.800}", // stronger emphasis (headings, etc.)
                    },
                    focusRing: {
                        value: "{colors.accent.500}", // focus outlines, inputs, etc.
                    },
                },
                border: {
                    default: {
                        value: {
                            base: "{colors.gray.200}",
                            _dark: "{colors.gray.200}",
                        },
                    },
                },
            },
        },
    },
});

const themeSystem = createSystem(defaultConfig, config);
export default themeSystem;