import { ChakraProvider } from "@chakra-ui/react"
import { ColorModeProvider } from "./color-mode"
import themeSystem from "../../configs/theme.config"

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={themeSystem}>
      <ColorModeProvider>{children}</ColorModeProvider>
    </ChakraProvider>
  )
}

export default Provider;
