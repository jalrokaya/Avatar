// Hero Slider
let slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;

setInterval(() => {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add("active");
}, 4000);

// Quantity Buttons
document.querySelectorAll(".plus").forEach(btn=>{
  btn.addEventListener("click", e=>{
    let input = e.target.previousElementSibling;
    input.value = parseInt(input.value) + 1;
  });
});

document.querySelectorAll(".minus").forEach(btn=>{
  btn.addEventListener("click", e=>{
    let input = e.target.nextElementSibling;
    if(parseInt(input.value)>0) input.value = parseInt(input.value)-1;
  });
});

// Order Summary
let order = [];
const orderSummary = document.getElementById("orderSummary");
const tableNoInput = document.getElementById("tableNo");

function updateOrderSummary(){
  if(order.length===0){
    orderSummary.innerHTML = "<h3>Order Summary</h3><p>No items added yet.</p><button id='lineOrderBtn' class='btn'>Send Order via Line</button>";
    addLineButtonEvent();
    return;
  }
  let html = "<h3>Order Summary</h3>";
  let total = 0;
  order.forEach(item=>{
    html+= `<p>${item.name} x ${item.qty} = ¥${item.qty*item.price}</p>`;
    total += item.qty*item.price;
  });
  html+= `<p><strong>Total: ¥${total}</strong></p>`;
  html+= `<p>Table No: ${tableNoInput.value || "N/A"}</p>`;
  html+= `<button id='lineOrderBtn' class='btn'>Send Order via Line</button>`;
  orderSummary.innerHTML = html;
  addLineButtonEvent();
}

// Add to Order
document.querySelectorAll(".addItem").forEach(btn=>{
  btn.addEventListener("click", e=>{
    const card = e.target.parentElement;
    const input = card.querySelector("input");
    const qty = parseInt(input.value);
    const name = input.dataset.item;
    const price = parseInt(input.dataset.price);
    if(qty>0){
      let existing = order.find(o=>o.name===name);
      if(existing){
        existing.qty = qty;
      } else {
        order.push({name,qty,price});
      }
      updateOrderSummary();
    }
  });
});

// Line Order Button
function addLineButtonEvent(){
  const lineBtn = document.getElementById("lineOrderBtn");
  if(!lineBtn) return;
  lineBtn.addEventListener("click", ()=>{
    if(order.length===0){
      alert("Please add items first.");
      return;
    }
    let msg = `Table No: ${tableNoInput.value || "N/A"}%0AOrder:%0A`;
    order.forEach(item=>{
      msg += `${item.name} x ${item.qty} = ¥${item.qty*item.price}%0A`;
    });
    let total = order.reduce((acc,item)=>acc+item.qty*item.price,0);
    msg += `Total: ¥${total}`;
    const lineURL = `https://line.me/R/msg/text/?${msg}`;
    window.open(lineURL,"_blank");
  });
}
