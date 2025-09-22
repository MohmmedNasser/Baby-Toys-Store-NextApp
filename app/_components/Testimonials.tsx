import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
    return (
        <section className="py-16">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Hear from Other Happy Parents
                    </h6>
                    <p className="text-gray-800">Customer testimonials</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
                    <TestimonialCard />
                    <TestimonialCard />
                    <TestimonialCard />
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
