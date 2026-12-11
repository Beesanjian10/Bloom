import {useState} from "react";
import "../css/global.css";
import "../css/cart.css";

export default function Cart({onNavigate}) {
  const [cart,setCart]=useState(()=> {
    return JSON.parse(localStorage.getItem("bloom_cart")) || [];
  });

  function updateCart(newCart) {
  setCart(newCart);
  localStorage.setItem("bloom_cart", JSON.stringify(newCart));
}

function changeQuantity(id, amount) {
  const newCart = cart.map(function(product) {
    if (String(product.id) === String(id)) {
      if (product.quantity + amount >= 1) {
        return {
          ...product,
          quantity: product.quantity + amount
        };
      }
    }
    return product;
  });
  updateCart(newCart);
}

function removeProduct(id) {
  const newCart = cart.filter(function(product) {
    return String(product.id) !== String(id);
  });
  updateCart(newCart);
}

function calculateSubtotal() {
  let subtotal = 0;
  cart.forEach(function(product) {
    subtotal += product.price * product.quantity;
  });
  return subtotal.toFixed(2);
}

  return (
     <div className="bg-bloom-cream text-bloom-body font-sans antialiased">
      
      {/* Main Page Content */}
      <main className="grow max-w-7xl mx-auto w-full px-6 py-12">
        
        {/*Cart header */}
        <section className="cart_header mb-10">
          <h1 className="font-serif text-4xl md:text-5xl mb-3">
            Your Shopping Cart
          </h1>
          <p>
            Review your selected blooms before checkout.
          </p>
        </section>

        {/*Cart layout */}
        {cart.length >0 && (
          <section className="cart_layout grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
             
             {cart.map(function(product){
              return(
                <div key={product.id}
                className="cart_item flex items-center gap-6 p-6 rounded-xl mb-4">

                  <img src={product.image} alt={product.name}
                  className="product_image w-24 h-24 rounded-lg object-cover"></img>

                <div className="flex-1 flex flex-col gap-2">

                  <h3 className="font-serif text-xl">
                     {product.name}
                  </h3>
                  <p className="product_price">
                     ${product.price}
                  </p>

                  <div className="quantity_control flex items-center gap-3">
                    <button type="button" onClick={() => changeQuantity(product.id, -1)}>
                      -
                    </button>
                    <span>{product.quantity}</span>
                    <button type="button" onClick={() => changeQuantity(product.id, 1)}>
                      +
                    </button>

                  </div>
                </div>
                  <button type="button" className="remove_button"
                  onClick={() => removeProduct(product.id)}>
                    Remove
                  </button>
                </div>
              );
             })}
            </div>

            {/*Order summary*/}
            <div className="order_summary p-6 rounded-xl">
              <h2 className="font-serif text-2xl mb-6">
                Order Summary
              </h2>
              <div className="flex justify-between items-center mb-4">
                <span>Subtotal</span>
                <span className="cart_subtotal">${calculateSubtotal()}</span>
              </div>
              <hr className="my-5"></hr>
              <p className="text-sm mb-6">
                Shipping calculated at checkout.
              </p>
              <button type="button" onClick={() => onNavigate("checkout")}
              className="checkout_button block w-full text-center py-3 rounded-full">
                Proceed to Checkout
              </button>
            </div>
          </section>
        )}

        {/*Empty cart*/}
        {cart.length === 0 && (
          <section className="empty_cart text-center p-12 rounded-xl">
            <h2 className="font-serif text-3xl mb-4">
              Your Cart is Empty
            </h2>
            <p className="mb-6">
              Discover our beautiful collection
              and find your perfect bloom.
            </p>
            <button
              type="button" onClick={() => onNavigate("shop")}
              className="continue_button inline-block px-8 py-3 rounded-full">
              Continue Shopping
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
