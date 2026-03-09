import ToasterReseter from "@components/shared/ToasterReseter";
import { Toaster } from "@components/ui/toaster";
import { Header } from "@components/shared/Header";
import { Footer } from "@components/shared/Footer";
import { SearchModal } from "@components/shared/SearchModal";
import { AuthModal } from "@components/shared/AuthModal";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";

const RootLayout = () => {
    return <>
        <Header />    
        <Suspense fallback={null}>
            <Outlet />
        </Suspense>
        <Footer />
        <SearchModal />
        <AuthModal />
        <Toaster />
        <ToasterReseter />
    </>
}

export default RootLayout;
