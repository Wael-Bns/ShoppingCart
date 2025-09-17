import { Button } from "@mui/material";
import type { ProductCardProps } from "../types";

export default function ProductCard({product}:ProductCardProps){
    return (<div className="productcard">
        <img src={product.images[0]} alt={product.title} />
        <p>{product.title}</p>
        <p><b>Price : </b>{product.price} TND</p>
        <Button>Add to cart</Button>
    </div>);
}