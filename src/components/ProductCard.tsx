import { Button } from "@mui/material";
import type { ProductCardProps } from "../types";

export default function ProductCard({product}:ProductCardProps){
    return (<div className="product">
        <img src={product.images[0]} alt={product.title} />
        <h2>{product.title}</h2>
        <h3>{product.price}</h3>
        <Button>Add to card</Button>
    </div>);
}