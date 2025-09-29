import Image from "next/image";

export interface FeatureCardProps {
    title: string;
    description: string;
    image: string;
}

const FeatureCard = (features: FeatureCardProps) => {
    return (
        <div className="flex flex-col items-center justify-center space-y-3 text-center p-3 rounded-xl group bg-[#FFFAF4] first:bg-[#F4FAFF] last:bg-[#F4FFF5]">
            <div>
                <Image
                    src={features.image}
                    width={75}
                    height={75}
                    alt="feature-img"
                    className="object-cover"
                />
            </div>
            <div>
                <h6 className="font-bold group-first:text-[#12AEE0] text-[#E87B16] group-last:text-[#06C825]">
                    {features.title}
                </h6>
                <p className="text-sm text-gray-800 mt-2 font-medium">
                    {features.description}
                </p>
            </div>
        </div>
    );
};

export default FeatureCard;
