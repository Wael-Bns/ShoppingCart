import type { ProductCardProps } from "../types";
import AddToCartButton from "./AddToCartDialog";

export default function ProductCard({product}:ProductCardProps){
    return (<div className="productcard">
        <img src={product.images[0]} alt={product.title} />
        <p>{product.title}</p>
        <p><b>Price : </b>{product.price} TND</p>
        <AddToCartButton product={product} />
    </div>);
}