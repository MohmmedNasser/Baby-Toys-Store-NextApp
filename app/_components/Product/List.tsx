"use client";

import { useEffect, useState } from "react";
import ProductCard from "./Card";
import { getProducts } from "../../_utils/api";

export interface Product {
    id: string;
    name: string;
    slug: string;
    realPrice: number;
    sellingPrice: number;
    productType: string;
    description?: string;
    banner: {
        url: string;
    };
    categories: {
        id: string;
        name: string;
    }[];
}

const List = () => {
    const [products, setProducts] = useState<Product[]>([]);

    const getProductsFun = async () => {
        try {
            await getProducts().then((res) => {
                console.log(res.products);
                setProducts(res.products);
            });
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProductsFun();
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
            {products.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default List;
