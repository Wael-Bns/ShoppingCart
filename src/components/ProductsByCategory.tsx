import { useLoaderData, useNavigation } from "react-router-dom";
import ProductCard from "./ProductCard";
import type { ProductType } from "../types";
import { CircularProgress } from "@mui/material";

export default function ProductsByCategory(){
    const navigation = useNavigation();
    const products:ProductType[] = useLoaderData();
    
    if(navigation.state === "loading"){
        return <CircularProgress style={{position:"absolute",top:"50%",left:"50%",}}/>
    }
    
    return (<div className="products">
        {products?.map(p => (
            <ProductCard product={p} key={p.id}/>
        ))}
    </div>)    
}