import React from "react"
import ReactDOM from "react-dom/client"
import { ThemeProvider } from "./context/ThemeContext.jsx"
import { ToastProvider } from "./components/ui/Toast.jsx"
import { MembersProvider } from "./context/MembersContext.jsx"
import { ProductsProvider } from "./context/ProductsContext.jsx"
import { OrdersProvider } from "./context/OrdersContext.jsx"
import { CartProvider } from "./context/CartContext.jsx"
import App from "./App.jsx"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <MembersProvider>
          <ProductsProvider>
            <OrdersProvider>
              <CartProvider>
                <App />
              </CartProvider>
            </OrdersProvider>
          </ProductsProvider>
        </MembersProvider>
      </ToastProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
