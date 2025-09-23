import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import React from "react";
import type { CartItemType, ProductCardProps } from "../types";

export default function AddToCartButton({product}:ProductCardProps) {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddToCart = () => {
      const cart:CartItemType[] = JSON.parse(localStorage.getItem("cart") || "[]");
      if(!cart.find(p => p.id === product.id.toString())){
        const newCartItem:CartItemType = {
            id:product.id.toString(),
            name:product.title,
            price:product.price,
            quantity: 1
        }
        cart.push(newCartItem);
        localStorage.setItem("cart",JSON.stringify(cart));
      }
      setOpen(false);
    }

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        Add to Cart
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Add product to cart"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to add to cart ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={handleAddToCart} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
    {/* {okAlert && <Alert sx={{position:"absolute",left:0,bottom:0}}
        severity="success"
        onClose={() => setOkAlert(false)}
        >Product added to cart successfully</Alert>} */}
    </>
  );
}