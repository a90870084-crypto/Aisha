let openshopping = document.querySelector('.shopping');
let closeshopping = document.querySelector('.closeshopping');
let list = document.querySelector('.list');
let listcard = document.querySelector('.listcard');
let body = document.querySelector('body');
let total = document.querySelector('.total');
let quantity = document.querySelector('.quantity');

openshopping.addEventListener('click', () => {
    body.classList.add('active');
});

closeshopping.addEventListener('click', () => {
    body.classList.remove('active');
});

let products = [
    { id: 1, name: 'Product 1', image: 'https://via.placeholder.com/150', price: 120000 },
    { id: 2, name: 'Product 2', image: '2.PNG', price: 130000 },
    { id: 3, name: 'Product 3', image: '3.PNG', price: 220000 },
    { id: 4, name: 'Product 4', image: '4.PNG', price: 1250000 },
    { id: 5, name: 'Product 5', image: '5.PNG', price: 150000 },
    { id: 6, name: 'Product 6', image: '6.PNG', price: 160000 }
];

let listcards = {};

function initApp() {
    products.forEach((value, key) => {
        let newDiv = document.createElement('div');
        newDiv.classList.add('item');
        newDiv.innerHTML = `
            <img src="image/${value.image}"/>
            <div class="title">${value.name}</div>
            <div class="price">${value.price.toLocaleString()}</div>
            <button onclick="addToCart(${key})">Add To Cart</button>
        `;
        list.appendChild(newDiv);
    });
}
initApp();

function addToCart(key) {
    if (!listcards[key]) {
        listcards[key] = { ...products[key], quantity: 1 };
    } else {
        listcards[key].quantity++;
    }
    reloadCart();
}

function reloadCart() {
    listcard.innerHTML = '';
    let count = 0;
    let totalprice = 0;

    Object.entries(listcards).forEach(([key, value]) => {
        totalprice += value.price * value.quantity;
        count += value.quantity;

        let newDiv = document.createElement('li');
        newDiv.innerHTML = `
            <div><img src="image/${value.image}"/></div>
            <div>${value.name}</div>
            <div>${(value.price * value.quantity).toLocaleString()}</div>
            <div>
                <button onclick="changeQuantity(${key}, ${value.quantity - 1})">-</button>
                <span class="count">${value.quantity}</span>
                <button onclick="changeQuantity(${key}, ${value.quantity + 1})">+</button>
            </div>
        `;
        listcard.appendChild(newDiv);
    });

    total.innerText = totalprice.toLocaleString();
    quantity.innerText = count;
}

function changeQuantity(key, quantity) {
    if (quantity <= 0) {
        delete listcards[key];
    } else {
        listcards[key].quantity = quantity;
    }
    reloadCart();
}