import { useLoaderData, useNavigation } from "react-router-dom";
import type { ProductType } from "../types";
import ProductCard from "./ProductCard";
import { CircularProgress } from "@mui/material";



export default function Products(){
    const navigation = useNavigation();
    const products = useLoaderData() as ProductType[];
    
    if(navigation.state === "loading"){
        return <CircularProgress style={{position:"absolute",top:"50%",left:"50%",}}/>
    }
    
    return (<div className="products">
        
        {products?.map(p => (
            <ProductCard product={p} key={p.id}/>
        ))}
    </div>)
}