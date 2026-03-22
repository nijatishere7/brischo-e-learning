// Components
import Hero from "./components/Hero";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Courses from "./components/Courses";
import BrandBanner from "./components/BrandBanner";
import Testimonials from "./components/Testimonials";
import WhyLearnLive from "./components/WhyLearnLive";
import CourseCategories from "./components/CourseCategories";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BrandBanner />
        <CourseCategories />
        <Courses />
        <WhyLearnLive />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
