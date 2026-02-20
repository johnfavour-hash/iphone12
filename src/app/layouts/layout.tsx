import ToasterReseter from "@components/shared/ToasterReseter";
import { Toaster } from "@components/ui/toaster";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";

const RootLayout = () => {
    return <>
        <Suspense fallback={null}>
            <Outlet />
        </Suspense>
        <Toaster /> {/* global toast notifications */}
        <ToasterReseter /> {/* reset toast notifications */}
    </>
}

export default RootLayout;