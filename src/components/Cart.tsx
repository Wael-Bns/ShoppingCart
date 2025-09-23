import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import type { CartItemType } from "../types";


export default function Cart(){
    const [editingId, setEditingId] = useState<string>("");
    const [q, setQ] = useState("");
    const [products, setProducts ] = useState<CartItemType[]>([]);

    useEffect(() => {
      const cart:CartItemType[] = JSON.parse(localStorage.getItem("cart") || "[]");
      setProducts(cart);
    },[])

    let sum = 0;
    for(let i=0;i<products.length;i++){
        sum+=products[i].price*products[i].quantity;
    }

    const handleEditQuantity = (id: string,quantity:string) =>{
      setEditingId(id);
      setQ(quantity);
    }
    const handleSave = (id: string) =>{
      setEditingId("");
      const newP = products.map(p => p.id === id ? {...p,quantity:Number(q)}:p); 
      setProducts(newP);
      localStorage.setItem("cart",JSON.stringify(newP));
    }
    const handleDelete = (id:string) => {
      const newP = products.filter(p => p.id !== id);
      setProducts(newP);
      localStorage.setItem("cart",JSON.stringify(newP));
    }

    return (<>
    {products.length === 0 ? <h1>Oops your cart is empty</h1>
    : 
    <TableContainer component={Paper} sx={{marginTop:"40px"}}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell><b>Product Id</b></TableCell>
            <TableCell><b>Product Name</b></TableCell>
            <TableCell><b>Price</b></TableCell>
            <TableCell><b>Quantity</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((item) => (
            item.id !== editingId ? 
            <TableRow
              key={item.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {item.id}
              </TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.price}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell><Button onClick={() => handleEditQuantity(item.id,item.quantity.toString())}>Edit Quantity</Button></TableCell>
              <TableCell><Button onClick={() => handleDelete(item.id)}>Delete</Button></TableCell>
            </TableRow> 
            : //when the product is with the editing id then change its input
            <TableRow
              key={item.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {item.id}
              </TableCell>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.price}</TableCell>
              <TableCell><TextField value={q}
                  onChange = {e => setQ(Math.max(1,Number(e.target.value)).toString())} sx={{width:"70px","& .MuiOutlinedInput-input": {padding: "5px"}}} 
                  type="number" /></TableCell>
              <TableCell><Button onClick={() => handleSave(item.id.toString())}>Save</Button></TableCell>
              <TableCell><Button onClick={() => handleDelete(item.id)}>Delete</Button></TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell align="right"><b>Total Price : </b>{sum} TND</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
    }
    </>)
}