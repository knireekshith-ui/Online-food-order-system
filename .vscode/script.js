
const foods = [
    {
        id: 1,
        name: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 2,
        name: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Biryani",
        price: 180,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 4,
        name: "Dosa",
        price: 60,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },
    {
        id: 5,
        name: "Sandwich",
        price: 80,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 6,
        name: "French Fries",
        price: 70,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 7,
        name: "Noodles",
        price: 120,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500"
    },
    {
        id: 8,
        name: "Ice Cream",
        price: 90,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// UPDATE CART COUNT

function updateCount() {
    const counts = document.querySelectorAll(".cart-count");

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    counts.forEach(count => {
        count.textContent = totalItems;
    });
}

// DISPLAY FOOD ITEMS

function displayFoods(items = foods) {
    const foodList = document.getElementById("food-list");

    if (!foodList) return;

    if (items.length === 0) {
        foodList.innerHTML = "<h3>No food found!</h3>";
        return;
    }

    foodList.innerHTML = items.map(food => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>

            <button onclick="addToCart(${food.id})">
                🛒 Add to Cart
            </button>
        </div>
    `).join("");
}

// ADD FOOD TO CART AND OPEN NEW PAGE

function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";
}

// DISPLAY CART ITEMS

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartItems || !totalElement) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Your cart is empty! 😔</h3>";
        totalElement.textContent = "0";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <h3>${item.name}</h3>

            <p>Price: ₹${item.price}</p>

            <p>Quantity: ${item.quantity}</p>

            <button onclick="changeQuantity(${item.id}, -1)">−</button>

            ${item.quantity}

            <button onclick="changeQuantity(${item.id}, 1)">+</button>

            <button onclick="removeItem(${item.id})">
                Remove
            </button>

            <h3>Subtotal: ₹${item.price * item.quantity}</h3>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    totalElement.textContent = total;
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
}

// REMOVE FOOD

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// SAVE CART

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
    updateCount();
}

// PLACE ORDER

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Total Amount: ₹" + total +
        "\n\nThank you for ordering with FoodExpress!"
    );

    cart = [];

    localStorage.removeItem("cart");

    displayCart();
    updateCount();

    window.location.href = "index.html";
}

// SEARCH FOOD

const search = document.getElementById("search");

if (search) {
    search.addEventListener("input", function() {
        const value = this.value.toLowerCase();

        const filteredFoods = foods.filter(food =>
            food.name.toLowerCase().includes(value)
        );

        displayFoods(filteredFoods);
    });
}

// LOAD WEBSITE

displayFoods();
displayCart();
updateCount();
