import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Categories from "@/components/Categories";
import AboutAnimation from "@/components/AboutAnimation";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProductSpotlight from "@/components/FeaturedProductSpotlight";
import BrandStory from "@/components/BrandStory";
import Testimonials from "@/components/Testimonials";
import AbstractCards from "@/components/AbstractCards";
import Footer from "@/components/Footer";

const Page = () => {
  return (
    <>
      <Hero />
      <Products />
      <Categories />
      <AboutAnimation />
      <WhyChooseUs />
      <FeaturedProductSpotlight />
      <BrandStory />
      <Testimonials />
      <AbstractCards />
      <Footer />
    </>
  );
};

export default Page;
