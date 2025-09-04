import React from "react";
import "./ProductList.css";
import ProductData from "./Metadata";
const ProductList = () => {
  console.log("ProductData", ProductData);

  return (
    <>
      <div class="product-list-container">
        <div class="product-category">Desserts</div>
        <div class="product-items-wrapper">
          {ProductData.map((product, index) => (
            <div class="product-item" key={index}>
              <div class="product-img">
                <img src={product.image.thumbnail} alt={product.name} />
                <button class="add-to-cart-btn">
                  <img
                    src={
                      process.env.PUBLIC_URL +
                      "/assets/images/icon-add-to-cart.SVG"
                    }
                    alt={product.name}
                  />{" "}
                 <span class="add-to-cart-text"> Add to Cart </span>
                </button>
              </div>
              <div class="product-category-text">{product.category}</div>
              <div class="product-name">{product.name}</div>
              <div class="product-price">${product.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductList;
