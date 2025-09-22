import Image from "next/image";
import Link from "next/link";
import { Product } from "./List";
import { ShoppingCart } from "lucide-react";
const Card = ({ product }: { product: Product }) => {
    return (
        <div className="overflow-hidden">
            <div className="border border-[#D4D4D4] rounded-2xl overflow-hidden relative h-[295px]">
                <Image
                    src={product.banner.url}
                    alt={product.name}
                    width="295"
                    height="295"
                    className="w-full h-full object-cover"
                />
                <div className="absolute end-4 top-4">
                    <Link
                        href={`/product/${product.slug}`}
                        className="cursor-pointer"
                    >
                        <ShoppingCart color="#9E9E9E" size={20} />
                    </Link>
                </div>
            </div>
            <div className="p-4">
                <Link
                    className="text-black font-semibold mb-2 block"
                    href={`/product/${product.slug}`}
                    title={product.name}
                >
                    {product.name}
                </Link>
                <div className="flex items-center gap-2">
                    <span className="text-[#25BF0C] font-bold">
                        $ {product.sellingPrice}.00
                    </span>
                    <span className="line-through text-gray-400 text-sm pt-1">
                        $ {product.realPrice}.00
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Card;
