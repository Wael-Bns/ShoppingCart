import { useParams } from "react-router-dom";
import type { ProductType } from "../types";
import ProductCard from "./ProductCard";
import { useEffect, useState } from "react";
import { getProducts, getProductsByCategory } from "../services/productsService";
import { Alert, CircularProgress } from "@mui/material";

type categoryId = {
    slug: string | undefined;
}

export default function Products(){

    const {slug} = useParams<categoryId>();
    const [products, setProducts] = useState<ProductType[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        const getData = async function () {
        try{
            setLoading(true);
            if(slug == undefined){
                const list = await getProducts();
                setError(false);
                setProducts(list);
            }
            else{
                const list = await getProductsByCategory(slug);
                setError(false);
                setProducts(list);
            }
        }
        catch(err){
            setError(true);
            console.log(err);
        }
        finally{
            setLoading(false);
        }}
        getData();
    },[slug])

    return (<div className="products">
        {loading && <CircularProgress />}
        {error && <Alert severity="error"/>}
        {!error && products?.map(p => (
            <ProductCard product={p} key={p.id}/>
        ))}
    </div>);
}