import { Star } from "lucide-react";
import Image from "next/image";

type testimonialProps = {
    rating: number;
    body: string;
    name: string;
    avatar: string;
};

const TestimonialCard = (testimonial: testimonialProps) => {
    return (
        <div className="bg-[#FAEFEF] relative rounded-[10px] min-h-[216px] pt-9 pb-4 px-11">
            <div className="flex items-center gap-3 mb-4">
                {Array.from({ length: testimonial.rating }, (_, index) => (
                    <Star key={index + 1} color="#FFDA1C" />
                ))}
            </div>
            <blockquote className="text-gray-700 mb-4">
                {testimonial.body}
            </blockquote>
            <div className="flex items-center gap-2 text-gray-600 font-bold">
                <Image
                    src={testimonial.avatar}
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-full"
                />
                <p>{testimonial.name}</p>
            </div>

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img1.svg"
                alt="testimonials-pattern1"
                className="absolute top-1 end-[17px] w-7 h-7"
            />

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img2.svg"
                alt="testimonials-pattern1"
                className="absolute top-4 end-[86px] w-12 h-10"
            />

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img5.svg"
                alt="testimonials-pattern1"
                className="absolute bottom-[53px] end-0 w-10 h-12"
            />

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img3.svg"
                alt="testimonials-pattern1"
                className="absolute bottom-3 end-3 w-11 h-9"
            />

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img4.svg"
                alt="testimonials-pattern1"
                className="absolute bottom-[31px] start-0 w-8 h-10"
            />
        </div>
    );
};

export default TestimonialCard;
