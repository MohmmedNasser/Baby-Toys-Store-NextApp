import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
    const testimonials = [
        {
            rating: 5,
            body: " Sagittis vitae et leo duis ut diam quam nulla porttitor massa id neque aliquam",
            name: "Jessica",
            avatar: "/img/testimonials/avatar1.png",
        },
        {
            rating: 5,
            body: " Sagittis vitae et leo duis ut diam quam nulla porttitor massa id neque aliquam",
            name: "John Smith",
            avatar: "/img/testimonials/avatar2.png",
        },
        {
            rating: 5,
            body: " Sagittis vitae et leo duis ut diam quam nulla porttitor massa id neque aliquam",
            name: "Andrea",
            avatar: "/img/testimonials/avatar3.png",
        },
        // {
        //     rating: 5,
        //     body: " Sagittis vitae et leo duis ut diam quam nulla porttitor massa id neque aliquam",
        //     name: "Hani",
        //     avatar: "/img/testimonials/avatar1.png",
        // },
    ];

    return (
        <section className="py-16">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Hear from Other Happy Parents
                    </h6>
                    <p className="text-gray-800 font-medium">
                        Customer testimonials
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
