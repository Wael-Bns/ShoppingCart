import type { LoaderFunctionArgs } from "react-router-dom";
import { getProducts, getProductsByCategory } from "./productsService";

export async function AllProductsLoader(){
    try{
        const list = await getProducts();
        return list;
    }
    catch(error){
        throw new Error(`Error when loading products ${error}`);
    }
}

export async function ProductsByCategoryLoader({params}:LoaderFunctionArgs){
    if (!params.slug) {
        throw new Error('Category slug is missing');
    }
    const list = await getProductsByCategory(params.slug);
    return list;
}