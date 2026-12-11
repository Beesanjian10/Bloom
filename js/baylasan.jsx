// care guide search
const searchInput=document.getElementById("care_search");
if(searchInput){
    const cards=document.querySelectorAll(".care_card");
    searchInput.addEventListener("input",function() {
        const searchValue=searchInput.Value.toLowerCase();
        cards.forEach(function(card) {
            const text=card.textContent.toLowerCase();
            if(text.includes(searchValue)){
                card.style.display="";
            }
            else{
                card.style.display="none";
            }
        });
    });
}

//Cart Page
const cartItems = document.getElementById("cart_items");
if (cartItems) {
    const cart = getCart();
    const cartLayout = document.getElementById("cart_layout");
    const emptyCart = document.getElementById("empty_cart");

    if (cart.length === 0) {
        cartLayout.classList.add("hidden");
        emptyCart.classList.remove("hidden");
    }

   else{
    cartLayout.classList.remove("hidden");
    emptyCart.classList.add("hidden");
    cartItems.innerHTML="";
    cart.forEach(function(product){
        cartItems.innerHTML+=`
         <div class="cart_item flex items-center gap-6 p-6 rounded-xl mb-4">
            <img src="${product.image}" alt= alt="${product.name}"
             class="product_image w-24 h-24 rounded-lg object-cover">

                <div class="flex-1 flex flex-col gap-2">
                    <h3 class="font-serif text-xl">
                        ${product.name}
                    </h3>
                    <p class="product_price">
                        $${product.price}
                    </p>
                    <div class="quantity_control flex items-center gap-3">
                        <button type="button" onclick="changeQuantity('${product.id}', -1)" >-</button>
                        <span>${product.quantity}</span>
                        <button type="button" onclick="changeQuantity('${product.id}', 1)">+</button>
                    </div>
                </div>
                <button type="button" class="remove_button"
                onclick="removeProduct('${product.id}')">
                    Remove
                </button>
            </div>
       `;
    }); //end forEach
    calculateSubtotal();
   } //end else
} //end if

   function changeQuantity(id,amount){
    const cart=getCart();
    const product=cart.find(function(item){
        return String(item.id)===String(id);
    });
    if(product){
        if(product.quantity+amount>=1){
            product.quantity+=amount;
            localStorage.setItem("bloom_cart",JSON.stringify(cart));
            updateCartBadge();
            location.reload();
        }
    }
   }

   function removeProduct(id){
    let cart=getCart();
    cart=cart.filter(function(item){
        return String(item.id) !==String(id);
    });
    localStorage.setItem("bloom_cart",JSON.stringify(cart));
    updateCartBadge();
    location.reload();
   }

   function calculateSubtotal(){
    const cart=getCart();
    let subtotal=0;
    cart.forEach(function(product){
        subtotal+=product.price * product.quantity;
    });
    document.getElementById("cart_subtotal").textContent="$"+subtotal.toFixed(2);
   }