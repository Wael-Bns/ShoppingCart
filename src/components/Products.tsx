import { useEffect, useState } from "react";
import { getProducts } from "../services/productsService";
import { type ProductType } from "../types";
import { Alert, CircularProgress } from "@mui/material";
import ProductCard from "./ProductCard";


export default function Products(){
    const [loading, setLoading] = useState<boolean>(false);
    const [products, setProducts] = useState<ProductType[]>([]);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        const getData = async function () {
        try{
            setLoading(true);
            const list = await getProducts();
            setError(false);
            setProducts(list);
        }
        catch(err){
            setError(true);
            console.log(err);
        }
        finally{
            setLoading(false);
        }}
        getData();
    },[])

    return (<div className="products">
        {loading && <CircularProgress />}
        {!error && products?.map(p => (
            <ProductCard product={p} key={p.id}/>
        ))}
        {error && <Alert severity="error"/>}
    </div>);
}