import Image from "next/image";

const Banner = () => {
    return (
        <section className="py-16">
            <div className="container mx-auto">
                <div className="flex gap-4">
                    <div className="flex-1">
                        <Image
                            src="/img/banner1.png"
                            width={610}
                            height={338}
                            alt="banner"
                            className="object-contain w-full h-full"
                        />
                    </div>
                    <div className="flex-1">
                        <Image
                            src="/img/banner2.png"
                            width={610}
                            height={338}
                            alt="banner"
                            className="object-contain w-full h-full"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
