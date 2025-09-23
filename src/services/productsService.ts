import axios from "axios";
import type { CategoryType, ProductType } from "../types";

const API_URL = "https://api.escuelajs.co/api/v1";

const api = axios.create({
    baseURL:API_URL,
    timeout:10000
})

export async function getProducts(): Promise<ProductType[]>{
    try{
        const products = await api.get("/products",{});
        return products.data;
    }
    catch(error){
        throw new Error(`getProducts function error : ${error}`);
    }
}

export async function getCategories(): Promise<CategoryType[]>{
    try{
        const categories = await api.get("/categories",{});
        return categories.data;
    }
    catch(error){
        throw new Error(`getCategories function error : ${error}`);
    }
}

export async function getProductsByCategory(slug:string|undefined): Promise<ProductType[]>{
    try{
        const products = await api.get("/products",{
            params:{
                categorySlug:slug,
            }
        });
        return products.data;
    }
    catch(err){
        throw new Error(`getProductsByCategory function error : ${err}`);
    }
}

export async function getProductById(id: string):Promise<ProductType>{
    try{
        const product = await api.get(`/products`,
            {
                params:{
                    id:id
                }
            }
        )
        return product.data;
    }
    catch(err){
        throw new Error(`getProductById function failed ${err}`);
    }
}