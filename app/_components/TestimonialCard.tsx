import Image from "next/image";

const TestimonialCard = () => {
    return (
        <div className="bg-[#FAEFEF] relative rounded-[10px]">
            <blockquote>
                Sagittis vitae et leo duis ut diam quam nulla porttitor massa id
                neque aliquam
            </blockquote>
            <div>
                <p>Jessica</p>
                <Image
                    src="/img/testimonials/avatar1.png"
                    alt=""
                    width={40}
                    height={40}
                    className="rounded-full"
                />
            </div>

            <Image
                width={47.5}
                height={40.32}
                src="/img/testimonials/testimonials-img1.svg"
                alt="testimonials-pattern1"
                className="absolute top-0 left-0"
            />
        </div>
    );
};

export default TestimonialCard;
