const body = document.querySelector('body');
const main = document.querySelector('.main-cont');
const emptyCart = document.querySelector('.emptyCart-cont');
const cartDisplay = document.querySelector('.cart-display');
const displayDesserts = document.querySelector('.display-desserts');
const orderDisplay = document.querySelector('.order-display');
const orderTotal = document.querySelector('.order-total');
const confirmOrderBtn = document.querySelector('.confirm-order-btn');
const orderConfirmed = document.querySelector('.order-Confirmed');
const grandOrderTotal = document.querySelector('.grand-order-total');
const newButton = document.querySelector('.new-button');

const data = [
  {
    image: {
      thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
      mobile: "./assets/images/image-waffle-mobile.jpg",
      tablet: "./assets/images/image-waffle-tablet.jpg",
      desktop: "./assets/images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
    id: 1,
  },
  {
    image: {
      thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "./assets/images/image-creme-brulee-mobile.jpg",
      tablet: "./assets/images/image-creme-brulee-tablet.jpg",
      desktop: "./assets/images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
    id: 2,
  },
  {
    image: {
      thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
      mobile: "./assets/images/image-macaron-mobile.jpg",
      tablet: "./assets/images/image-macaron-tablet.jpg",
      desktop: "./assets/images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
    id: 3,
  },
  {
    image: {
      thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "./assets/images/image-tiramisu-mobile.jpg",
      tablet: "./assets/images/image-tiramisu-tablet.jpg",
      desktop: "./assets/images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
    id: 4,
  },
  {
    image: {
      thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
      mobile: "./assets/images/image-baklava-mobile.jpg",
      tablet: "./assets/images/image-baklava-tablet.jpg",
      desktop: "./assets/images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
    id: 5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
      mobile: "./assets/images/image-meringue-mobile.jpg",
      tablet: "./assets/images/image-meringue-tablet.jpg",
      desktop: "./assets/images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
    id: 6,
  },
  {
    image: {
      thumbnail: "./assets/images/image-cake-thumbnail.jpg",
      mobile: "./assets/images/image-cake-mobile.jpg",
      tablet: "./assets/images/image-cake-tablet.jpg",
      desktop: "./assets/images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
    id: 7,
  },
  {
    image: {
      thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
      mobile: "./assets/images/image-brownie-mobile.jpg",
      tablet: "./assets/images/image-brownie-tablet.jpg",
      desktop: "./assets/images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
    id: 8,
  },
  {
    image: {
      thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "./assets/images/image-panna-cotta-mobile.jpg",
      tablet: "./assets/images/image-panna-cotta-tablet.jpg",
      desktop: "./assets/images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
    id: 9,
  },
];

let rows = "";
let desserts = "";
let dessertsOrder = "";

data.forEach((product) => {
  rows += ` 
  <div class="relative">
       <img src="${
         product.image.desktop
       }" alt="" class="hidden md:block rounded-lg dimg-${product.id}">
       <img src="${
         product.image.mobile
       }" alt="" class="block md:hidden rounded-lg mimg-${product.id}">
       <!--  md:-->
       <button
         class="hidden absolute bottom-24 left-12 md:left-5 bg-red rounded-full px-3 py-2 border-2 
         additems-btn-${product.id} border-red border-opacity-50"
       >
         <div class="flex space-x-16">
           <img src="assets/images/icon-decrement-quantity.svg" 
           class="border opacity-80 rounded-full w-6 h-6 p-1 minus-icon-${
             product.id
           }" alt="" />
           <span class="number-${product.id} numbers text-white"></span>
           <img src="assets/images/icon-increment-quantity.svg" 
           class="border opacity-80 rounded-full w-6 h-6 p-1 plus-icon-${
             product.id
           }" alt="" />  
         </div>
       </button>   
       <button class="absolute bottom-24 left-12 md:left-5 bg-white rounded-full px-10 py-2 border-2 addtocart-btn-${
         product.id
       }">
           <div class="flex space-x-3">
               <img src="assets/images/icon-add-to-cart.svg" alt="">
               <p class="text-lg font-medium text-rose-900">Add to Cart</p>
           </div>
       </button>
           <p class="text-lg text-rose-400 mt-10">${product.category}</p>
           <p class="text-xl font-medium text-rose-900">${product.name}</p>
           <p class="text-xl font-medium text-red">$<span>${product.price.toFixed(
             2
           )}</span></p>
  </div>
  `;

  desserts += `
  <div class="flex flex-col adding-items-${product.id} hidden">
  <div class="flex justify-between mt-5">
              <div class="max-w-xl">
                <p class="text-xl font-medium text-rose-900">
                  ${product.name}
                </p>
                <div class="flex space-x-4">
                  <p class="text-xl font-medium text-red"><span class="items-selected-${
                    product.id
                  }"></span>x</p>
                  <p class="text-lg font-medium text-rose-300">
                    @ $<span>${product.price.toFixed(2)}</span>
                  </p>
                  <p class="text-lg font-medium text-rose-400">
                    $<span class="total-cal-${product.id}"></span>
                  </p>
                </div>
              </div>
              <div class="flex items-center">
                <div
                  class="rounded-full w-5 h-5 border-[2px] border-rose-300 p-[2px]"
                >
                  <img
                    src="assets/images/icon-remove-item.svg" 
                    alt=""
                    class="w-4 close-${product.id}"
                  />
                </div>
              </div>
              </div>
              <div class="border-b-2 border-rose-100 mt-2"></div>
              </div>
  `;

  dessertsOrder += `
  <div class="flex flex-col mt-3 order-items-${product.id} hidden">
  <div class="flex justify-between w-full">
                <div class="flex space-x-3">
                  <img
                    src="${product.image.thumbnail}"
                    alt=""
                    class="rounded-md w-16 h-16"
                  />
                  <div>
                    <p class="text-xl font-medium text-rose-900">
                      ${product.name}
                    </p>
                    <div class="flex space-x-4 mt-3">
                      <p class="text-xl font-medium text-red"><span class="order-items-selected-${
                        product.id
                      }"></span>x</p>
                      <p class="text-lg font-medium text-rose-300">
                        @ $<span>${product.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div class="flex items-center">
                  <p class="text-lg font-medium text-rose-900">$<span class="order-total-cal-${
                    product.id
                  }"></span></p>
                </div>
              </div>
              <div class="border-b-2 border-rose-200 mt-2"></div>
              </div>
  `;
});
main.innerHTML = rows;
displayDesserts.innerHTML = desserts;
orderDisplay.innerHTML = dessertsOrder;

let orderTotalValue = 0;
function updateOrderTotal() {
  if (orderTotalValue > 0) {
    emptyCart.classList.add("hidden");
    cartDisplay.classList.remove("hidden");
  } else {
    emptyCart.classList.remove("hidden");
    cartDisplay.classList.add("hidden");
  }
  orderTotal.textContent = orderTotalValue.toFixed(2);
  grandOrderTotal.textContent = orderTotalValue.toFixed(2);
}

function handleItem(item){
  const addToCartBtn = document.querySelector(`.addtocart-btn-${item.id}`);    
  const addItemsBtn = document.querySelector(`.additems-btn-${item.id}`);
  const minusIcon = document.querySelector(`.minus-icon-${item.id}`);
  const plusIcon = document.querySelector(`.plus-icon-${item.id}`);
  const number = document.querySelector(`.number-${item.id}`);
  const dimg = document.querySelector(`.dimg-${item.id}`);
  const mimg = document.querySelector(`.mimg-${item.id}`);
  const addingItems = document.querySelector(`.adding-items-${item.id}`);
  const itemsSelected = document.querySelector(`.items-selected-${item.id}`);
  const totalCal = document.querySelector(`.total-cal-${item.id}`);
  const close = document.querySelector(`.close-${item.id}`);
  const orderItems = document.querySelector(`.order-items-${item.id}`);
  const orderItemsSelected = document.querySelector(`.order-items-selected-${item.id}`);
  const orderTotalCal = document.querySelector(`.order-total-cal-${item.id}`);

  let increase = 0;
  let itemTotal = 0 ;

  function updateItemTotal(increase) {
    const previousItemTotal = itemTotal;
    itemTotal = increase * item.price;
    orderTotalValue += itemTotal - previousItemTotal;
    updateOrderTotal();
  }

  addToCartBtn.addEventListener('click',()=>{
    addItemsBtn.classList.remove('hidden');
    addToCartBtn.classList.add('hidden');
    dimg.classList.add('active');
    mimg.classList.add('active');
    increase++;
    number.textContent = increase;  
    addingItems.classList.remove('hidden');
    orderItems.classList.remove('hidden');
    updateValue(increase);  
  });
  function updateValue(increase){
    number.textContent = increase;
    itemsSelected.textContent = increase;
    totalCal.textContent = (increase*item.price).toFixed(2);
    orderItemsSelected.textContent = increase;
    orderTotalCal.textContent = (increase*item.price).toFixed(2);
    addingItems.classList.toggle("hidden", increase === 0);
    orderItems.classList.toggle("hidden", increase === 0);
    updateItemTotal(increase);
  }

  plusIcon.addEventListener('click',()=>{
    increase++;
    updateValue(increase);
  })
  minusIcon.addEventListener('click',()=>{
    if(increase > 0){
      increase--;
      if(increase === 0){
        // addingItems.classList.add('hidden');
        dimg.classList.remove('active');
        mimg.classList.remove('active');
        addItemsBtn.classList.add('hidden');
        addToCartBtn.classList.remove('hidden');
      }
      updateValue(increase);
    }
  })
  close.addEventListener('click',()=>{
    addingItems.classList.add('hidden');
    dimg.classList.remove('active');
    mimg.classList.remove('active');
    addItemsBtn.classList.add('hidden');
    orderItems.classList.add("hidden");
    addToCartBtn.classList.remove('hidden');
    orderTotalValue -= itemTotal;
    
    increase = 0;
    itemTotal = 0;
    number.textContent = increase;
    updateValue(increase);
    updateOrderTotal();
    
  })
};

data.forEach((items) => handleItem(items));

body.classList.remove("overflow-hidden");
confirmOrderBtn.addEventListener('click',(e)=>{
  e.preventDefault();
  // body.classList.add('blurred');
  orderConfirmed.classList.remove('hidden') ;
  // body.classList.add("overflow-hidden");
  // body.classList.toggle('blurred');
});
newButton.addEventListener('click',(e)=>{
  e.preventDefault();
  window.location.reload(); 
});