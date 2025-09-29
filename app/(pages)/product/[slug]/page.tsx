"use client";

import { Product } from "@/app/_components/Product/List";
import { getProductBySlug } from "@/app/_utils/api";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Image from "next/image";
import {
    Facebook,
    Instagram,
    Linkedin,
    Minus,
    Plus,
    ShoppingCart,
    Twitter,
} from "lucide-react";
import Link from "next/link";

const ProductDetails = () => {
    const [loading, setLoading] = useState(true);
    const [product, setProduct] = useState<Product | null>(null);
    const [quantity, setQuantity] = useState(1);
    const { slug } = useParams();

    const socialMedia = [
        {
            name: "Facebook",
            icon: <Facebook />,
            link: `https://www.facebook.com/sharer/sharer.php?u=${product?.slug}`,
        },
        {
            name: "Twitter",
            icon: <Twitter />,
            link: `https://twitter.com/intent/tweet?text=${product?.name}&url=${product?.slug}`,
        },
        {
            name: "Linkedin",
            icon: <Linkedin />,
            link: `https://www.linkedin.com/shareArticle?mini=true&url=${product?.slug}`,
        },
        {
            name: "Instagram",
            icon: <Instagram />,
            link: `https://www.instagram.com/p/${product?.slug}`,
        },
    ];

    useEffect(() => {
        setLoading(true);
        getProductBySlug(slug as string)
            .then((res) => {
                setProduct(res.products[0]);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [slug]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="flex flex-col items-center space-y-4">
                    <div className="w-12 h-12 border-4 border-[#0F83B2] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600 font-medium">
                        Loading product details...
                    </p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <p className="text-center text-gray-600 py-16">Product not found</p>
        );
    }

    return (
        <section className="py-16">
            <div className="container mx-auto">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/">Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{product.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
                    <div className="border border-[#EAEAEA] rounded-2xl overflow-hidden">
                        <Image
                            src={product.banner.url}
                            alt={product.name}
                            width={610}
                            height={611}
                            className="object-contain w-full h-[600px]"
                        />
                    </div>
                    <div>
                        <h1 className="font-bold text-3xl text-black">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-3 mt-7">
                            <p className="text-black font-bold text-xl">
                                $ {product.sellingPrice}.00
                            </p>
                            <p className="line-through text-gray-400 text-md">
                                $ {product.realPrice}.00
                            </p>
                        </div>
                        <p className="text-gray-600 mt-7">
                            {product.description?.substring(0, 300)}
                        </p>

                        <div className="flex items-center gap-2 mt-7">
                            <p className="text-black/85 font-semibold">
                                Share this:
                            </p>
                            <ul className="flex items-center gap-4">
                                {socialMedia.map((item) => (
                                    <>
                                        <li>
                                            <Link href={item.link}>
                                                <span className="text-gray-600">
                                                    {item.icon}
                                                </span>
                                            </Link>
                                        </li>
                                    </>
                                ))}
                            </ul>
                        </div>

                        <div className="flex items-center gap-2 mt-7">
                            <p className="text-black/85 font-semibold">
                                Category:
                            </p>
                            <span className="text-black/85 font-semibold">
                                {product?.categories.map((cat) => (
                                    <span key={cat.id}>{cat.name}</span>
                                ))}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 mt-7">
                            <div className="border-3 flex items-center  border-[#0F83B2] rounded-2xl">
                                <button
                                    className="w-12 h-12 text-3xl flex items-center justify-center cursor-pointer text-gray-600"
                                    onClick={() => setQuantity(quantity - 1)}
                                    disabled={quantity <= 1}
                                >
                                    <Minus size={18} />
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) =>
                                        setQuantity(parseInt(e.target.value))
                                    }
                                    min={1}
                                    className="w-10 h-12 text-center outline-0 border-none [-moz-appearance:_textfield] [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
                                />
                                <button
                                    className="w-12 h-12 text-3xl flex items-center justify-center cursor-pointer text-gray-600"
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                            <button className="bg-[#0F83B2] hover:bg-[#0F83B2]/80  transition-all duration-300 text-white px-5 py-2 rounded-2xl cursor-pointer flex items-center gap-2 h-13">
                                <ShoppingCart size={20} color="white" />
                                <span>Add to Cart</span>
                            </button>
                        </div>

                        <div className="p-4 border border-gray-300 rounded-2xl mt-7">
                            <p className="font-bold text-md text-black/90 mb-4">
                                Guaranteed Safe Checkout
                            </p>
                            <Image
                                src={"/img/safe-checkout.png"}
                                width={1000}
                                height={50}
                                alt="safe-checkout"
                                className="w-max h-full object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDetails;
