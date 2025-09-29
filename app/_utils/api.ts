import { CartData } from "@/types";
import { gql, GraphQLClient } from "graphql-request";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL : '';
const client = new GraphQLClient(BASE_URL);

const getCategory = async () => {
    const query = gql`
    query MyQuery {
        categories(first: 5) {
            id
            name
            icon {
                url
            }
        }
    }`

    const result = await client.request(query)

    return result;
}

const getProducts = async () => {
    const query = gql`
    query MyQuery {
        products {
            id
            name
            slug
            realPrice
            sellingPrice
            productType
            banner {
                url
            }
            categories {
                id
                name
            }
        }
        }
    `
    const result = await client.request(query)
    return result;
}

const getProductBySlug = async (slug: string) => {
    const query = gql`
    query ProductDetails {
        products(where: {slug: "${slug}"}) {
            id
            name
            slug
            description
            realPrice
            sellingPrice
            productType
            banner {
                url
            }
            categories {
                id
                name
            }
        }
    }

    `
    const result = await client.request(query)
    return result;
}


const addToCart = async (data: CartData) => {
    const query = gql`
        mutation AddToCart {
            createShoppingCart(
                data:  { productName: "${data.productName}", price: ${data.price}, productDescription: "${data.productDescription}", email: "${data.email} ", productImage: {connect: {id: "${data.productImageId} "}}, quantity: ${data.quantity}}
            ) {
                id
            }
            publishManyShoppingCarts(to: PUBLISHED) {
                count
            }
        }
    `
    const result = await client.request(query)
    return result;
}

export {
    getCategory,
    getProducts,
    getProductBySlug,
    addToCart
}