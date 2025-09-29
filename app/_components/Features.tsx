import FeatureCard, { FeatureCardProps } from "./FeatureCard";

const Features = () => {
    const features: FeatureCardProps[] = [
        {
            title: "Customer care",
            description: "24h hour follow up",
            image: "/img/features/feature-img1.png",
        },
        {
            title: "free ship",
            description: " Free shipping for 150$ and up",
            image: "/img/features/feature-img2.png",
        },
        {
            title: "Return",
            description: "Within 7 Days",
            image: "/img/features/feature-img3.png",
        },
    ];
    return (
        <section className="py-10">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
