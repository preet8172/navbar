let total = 0;

function addToCart(name, price){

let list = document.getElementById("cart-items");

let item = document.createElement("li");
item.innerText = name + " - $" + price;

list.appendChild(item);

total += price;

document.getElementById("total").innerText = total;

}