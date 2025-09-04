import logo from "./logo.svg";
import "./App.css";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  return (
    <div className="product-list-app">
      <div className="product-cart-section">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
}

export default App;
