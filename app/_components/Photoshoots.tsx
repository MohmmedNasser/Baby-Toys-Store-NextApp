import Image from "next/image";

const Photoshoots = () => {
    return (
        <section className="py-16">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Recent photoshoots
                    </h6>
                    <p className="text-gray-800 font-medium">Check gallery</p>
                </div>
            </div>
            <div className="flex items-center w-full mt-15">
                <div className="w-full">
                    <Image
                        src="/img/photoshoots/photoshoots-img1.png"
                        width={360}
                        height={360}
                        alt="photoshoots"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                        src="/img/photoshoots/photoshoots-img2.png"
                        width={360}
                        height={360}
                        alt="photoshoots"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                        src="/img/photoshoots/photoshoots-img3.png"
                        width={360}
                        height={360}
                        alt="photoshoots"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="w-full">
                    <Image
                        src="/img/photoshoots/photoshoots-img4.png"
                        width={360}
                        height={360}
                        alt="photoshoots"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default Photoshoots;
