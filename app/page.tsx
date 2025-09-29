import Hero from "./_components/Hero";
import Categories from "./_components/Categories";
import TopPicks from "./_components/TopPicks";
import Banner from "./_components/Banner";
import Testimonials from "./_components/Testimonials";
import Photoshoots from "./_components/Photoshoots";
import Features from "./_components/Features";
import Newsletter from "./_components/Newsletter";

export default function Home() {
    return (
        <>
            <Hero />
            <Categories />
            <TopPicks />
            <Banner />
            <Testimonials />
            <Photoshoots />
            <Features />
            <Newsletter />
        </>
    );
}
