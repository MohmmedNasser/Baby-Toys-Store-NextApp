"use client";

import Image from "next/image";
import { getCategory } from "../_utils/api";
import { useEffect, useState } from "react";

interface categories {
    id: string;
    icon: {
        url: string;
    };
    name: string;
}

const Categories = () => {
    const [categories, setCategories] = useState<categories[]>([]);

    useEffect(() => {
        getCategories();
    }, []);

    const getCategories = async () => {
        try {
            await getCategory().then((res) => {
                // console.log(res.categories);
                setCategories(res.categories);
            });
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="py-16">
            <div className="container mx-auto">
                <div className="text-center">
                    <h6 className="text-3xl text-main font-bold font-chalkboardse mb-2">
                        Find the Perfect Toy
                    </h6>
                    <p className="text-gray-800 font-medium">Our Collections</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
                    {categories &&
                        categories.map((cat: categories) => (
                            <div
                                className="flex flex-col items-center gap-4"
                                key={cat?.id}
                            >
                                <Image
                                    src={cat?.icon?.url}
                                    alt={cat.name}
                                    width={170}
                                    height={170}
                                    className="w-[170px] h-[170px] object-contain"
                                />
                                <p className="text-lg text-main font-bold">
                                    {cat.name}
                                </p>
                            </div>
                        ))}
                </div>
            </div>
        </section>
    );
};
export default Categories;
