import { Route, Routes, BrowserRouter } from "react-router-dom";
import AuthRoutes from "./auth.route";
import ProfileRoutes from "./profile.route";
import { lazy, Suspense } from "react";
import RootLayout from "@app/layouts/layout";
import ProductsPage from "@pages/products/page";
import AboutPage from "@pages/about/page";
import BlogPage from "@pages/blog/page";
import ContactPage from "@pages/contact/page";
import CartPage from "@pages/cart/page";

const HomePage = lazy(() => import("@pages/home/page"));
const DashboardPage = lazy(() => import("@pages/dashboard/page"));
const ProductDetailPage = lazy(() => import("@pages/products/ProductDetailPage"));


const Router = () => {
    return (
        <BrowserRouter>
            <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    {/* public routes */}
                    <Route element={<RootLayout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/products/:id" element={<ProductDetailPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/blog" element={<BlogPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/cart" element={<CartPage />} />
                    </Route>
                </Routes>
            </Suspense>

            {/* auth routes */}
            <AuthRoutes />

            {/* protected routes */}
            <ProfileRoutes />
        </BrowserRouter >
    )
}

export default Router;