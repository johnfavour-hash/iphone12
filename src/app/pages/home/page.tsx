import { HeroSection } from "@components/shared/HeroSection";

import { TopCategories } from "@components/shared/ProductsCategories";
import { FeaturedProducts } from "@components/shared/FeaturedProducts";
import { OculusVRShowcase } from "@components/shared/OculusVRShowcase";
import { IPadProShowcase } from "@components/shared/IPadProShowcase";
import { BlogNews } from "@components/shared/BlogNews";
import { HighlightsSection } from "@components/shared/HighlightsSection";
import { WhyUs } from "@components/shared/WhyUs";
import { NewsletterCTA } from "@components/shared/NewsletterCTA";
import { Footer } from "@components/shared/Footer";

const HomePage = () => {
    return (
        <>
            <HeroSection />

            <TopCategories />
            <WhyUs />
            <OculusVRShowcase />
            <FeaturedProducts />
            <IPadProShowcase />
            <HighlightsSection />
            <BlogNews />
            <NewsletterCTA />
        </>
    );
};

export default HomePage;
