import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Products from './components/Products.tsx'
import { AllProductsLoader, ProductsByCategoryLoader } from './services/loaders.ts'
import ProductsByCategory from './components/ProductsByCategory.tsx'
import ErrorPage from './components/ErrorPage.tsx'

const router = createBrowserRouter([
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
      }
    ]
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
