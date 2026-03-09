import { Route, Routes, BrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import RootLayout from "@app/layouts/layout";
import ProductsPage from "@pages/products/page";
import AboutPage from "@pages/about/page";
import BlogPage from "@pages/blog/page";
import ContactPage from "@pages/contact/page";
import CartPage from "@pages/cart/page";
import CheckoutPage from "@pages/checkout/page";

const HomePage = lazy(() => import("@pages/home/page"));
const DashboardPage = lazy(() => import("@pages/dashboard/page"));
const ProductDetailPage = lazy(() => import("@pages/products/ProductDetailPage"));
const SignupPage = lazy(() => import("@pages/auth/signup/page"));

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
                        <Route path="/checkout" element={<CheckoutPage />} />
                        {/* auth routes */}
                        <Route path="/auth/login" element={<p>Login</p>} />
                        <Route path="/auth/signup" element={<SignupPage />} />
                        <Route path="/auth/forgot-password" element={<p>Forgot Password</p>} />
                        {/* protected routes */}
                        <Route path="/profile" element={<p>Profile</p>} />
                        <Route path="/profile/:id/edit" element={<p>Edit Profile</p>} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter >
    )
}

export default Router;
