"use client";

import Image from "next/image";
import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
const Hero = () => {
    const [api, setApi] = useState<CarouselApi | undefined>(undefined);
    const [current, setCurrent] = useState<number>(0);
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        if (!api) return;

        setCount(api.scrollSnapList().length);

        const onSelect = () => setCurrent(api.selectedScrollSnap());

        api.on("select", onSelect);

        onSelect();

        return () => {
            api.off("select", onSelect);
        };
    }, [api]);

    return (
        <section className="">
            <Carousel
                setApi={setApi}
                opts={{
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                        delay: 5000,
                    }),
                ]}
            >
                <CarouselContent>
                    <CarouselItem className="w-full">
                        <Image
                            src={"/img/main-sec-img-1.jpg"}
                            alt=""
                            width={1000}
                            height={500}
                            className="w-full h-[500px] object-cover"
                        />
                    </CarouselItem>
                    <CarouselItem className="w-full">
                        <Image
                            src={"/img/main-sec-img-2.jpg"}
                            alt=""
                            width={1000}
                            height={500}
                            className="w-full h-[500px] object-cover"
                        />
                    </CarouselItem>
                    <CarouselItem className="w-full">
                        <Image
                            src={"/img/main-sec-img-3.jpg"}
                            alt=""
                            width={1000}
                            height={500}
                            className="w-full h-[500px] object-cover"
                        />
                    </CarouselItem>
                </CarouselContent>

                <div className="w-full flex items-center justify-between absolute top-1/2 -translate-y-1/2 z-20">
                    <CarouselPrevious className="relative left-2" />
                    <CarouselNext className="relative right-2" />
                </div>

                <div className="flex justify-center gap-3 absolute bottom-3 -translate-y-1/2 w-full">
                    {Array.from({ length: count }).map((_, i) => (
                        <button
                            key={i}
                            aria-label={`Go to slide ${i + 1}`}
                            onClick={() => api?.scrollTo(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer ${
                                i === current
                                    ? "scale-150 bg-primary"
                                    : "bg-white"
                            }`}
                        />
                    ))}
                </div>
            </Carousel>
        </section>
    );
};

export default Hero;
