import Hero from "./_components/Hero";
import Categories from "./_components/Categories";
import TopPicks from "./_components/TopPicks";
import Banner from "./_components/Banner";
import Testimonials from "./_components/Testimonials";

export default function Home() {
    return (
        <>
            <Hero />
            <Categories />
            <TopPicks />
            <Banner />
            <Testimonials />
        </>
    );
}
