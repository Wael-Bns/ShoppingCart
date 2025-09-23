import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import ErrorPage from "./components/ErrorPage";
import Products from "./components/Products";
import ProductsByCategory from "./components/ProductsByCategory";
import { AllProductsLoader, ProductsByCategoryLoader } from "./services/loaders";
import Cart from "./components/Cart";

export const router = createBrowserRouter([
  {
    path:"/",
    element:<App />,
    errorElement:<ErrorPage/>,
    children:[
      {
        index: true,
        element: <Products />,
        loader: AllProductsLoader
      },
      {
        path: ":slug",
        element: <ProductsByCategory />,
        loader: ProductsByCategoryLoader
      },
      {
        path:"/cart",
        element:<Cart />
      }
    ]
  }
])
