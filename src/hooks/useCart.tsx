import { useEffect, useState } from "react";
import type { CartItemType, ProductCardProps } from "../types";

export default function useCart(){
    const [products,setProducts] = useState<CartItemType[]>([]);

    useEffect(() =>{
        const cart:CartItemType[] = JSON.parse(localStorage.getItem("cart") || "[]");
        console.log("useCart mounted !!!");
        if(cart.length !== 0){
            // console.log({"cart":cart});
            setProducts(cart);
        }
    },[]);

    useEffect(() => {
        console.log(products);
        if(products.length !== 0)
            localStorage.setItem("cart",JSON.stringify(products));
    },[products]);  

    function AddProduct({product}:ProductCardProps){
        if(products.find(p => p.id === product.id.toString()))
             return ;
        const newCartItem:CartItemType = {
            id:product.id.toString(),
            name:product.title,
            price:product.price,
            quantity: 1
        }
        const NewP = products;
        NewP.push(newCartItem);
        setProducts(NewP);
}
    function DeleteProduct(id:string){
        setProducts(products.filter(p => p.id !== id));
    }

    function ChangeQuantity(id:string, q: number){
        setProducts(products.map(p => 
            p.id == id ? {...p,quantity:q}:p
        ));
    }

    return {products , AddProduct, DeleteProduct , ChangeQuantity};
}