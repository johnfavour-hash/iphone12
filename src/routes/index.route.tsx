import { Route, Routes, BrowserRouter } from "react-router-dom";
import AuthRoutes from "./auth.route";
import ProfileRoutes from "./profile.route";
import { lazy } from "react";
import RootLayout from "@app/layouts/layout";

const HomePage = lazy(() => import("@pages/home/page"));
const DashboardPage = lazy(() => import("@pages/dashboard/page"));


const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* public routes */}
                <Route element={<RootLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/about" element={<p>About</p>} />
                    <Route path="/contact" element={<p>Contact</p>} />
                </Route>
            </Routes>



            {/* auth routes */}
            <AuthRoutes />

            {/* protected routes */}
            <ProfileRoutes />
        </BrowserRouter >
    )
}

export default Router;