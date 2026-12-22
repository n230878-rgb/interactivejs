/* 1. General page styling */
// 1. Variables
let studentName = "";
let cart = [];
// 2. Food menu using objects
const foodItems = [
    {
        id: 1,
        name: "Manchuria",
        price: 80,
        image: "images/manchurian.jpg"
    },
    {
        id: 2,
        name: "Fried Rice",
        price: 100,
        image: "images/fried-rice.jpg"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        price: 150,
        image: "images/chicken-biryani.jpg"
    },
    {
        id: 4,
        name: "Egg Parota",
        price: 70,
        image: "images/egg-parota.jpg"
    },
    {
        id: 5,
        name: "Chicken Dosa",
        price: 100,
        image: "images/chicken-dosa.jpg"
    },
    {
        id: 6,
        name: "Rambo Biryani",
        price: 200,
        image: "images/rambo-biryani.jpg"
    },
    {
        id: 7,
        name: "Fruit Juices",
        price: 50,
        image: "images/fruit-juice.jpg"
    }
];


// 3. Display food items

function displayFoodItems() {
    const foodContainer =
        document.getElementById("foodItems");

    foodContainer.innerHTML = "";

    foodItems.forEach(function(food) {

        foodContainer.innerHTML += `
            <div class="food-card">

                <img src="${food.image}"
                     alt="${food.name}">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}


// 4. Add food to cart

function addToCart(id) {

    const food = foodItems.find(
        item => item.id === id
    );

    const existingItem = cart.find(
        item => item.id === id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}


// 5. Display cart

function displayCart() {

    const cartContainer =
        document.getElementById("cart");

    cartContainer.innerHTML = "";

    let subtotal = 0;

    cart.forEach(function(item) {

        let itemTotal =
            item.price * item.quantity;

        subtotal += itemTotal;

        cartContainer.innerHTML += `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}
                = ₹${itemTotal}

                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </p>
        `;
    });


    // GST calculation

    let gst = subtotal * 0.05;


    // Discount using arrow function

    const calculateDiscount =
        (amount) => amount * 0.10;

    let discount = subtotal >= 500
        ? calculateDiscount(subtotal)
        : 0;


    // Final amount

    let total = subtotal + gst - discount;

    cartContainer.innerHTML += `
        <hr>

        <p>Subtotal: ₹${subtotal.toFixed(2)}</p>

        <p>GST (5%): ₹${gst.toFixed(2)}</p>

        <p>Discount: ₹${discount.toFixed(2)}</p>

        <h3>Total: ₹${total.toFixed(2)}</h3>
    `;
}


// 6. Remove item from cart

function removeFromCart(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    displayCart();
}


// 7. Variables and scope

document.getElementById("scopeBtn")
.addEventListener("click", function() {

    let message = "This is a block-scoped variable.";

    alert(message);
});


// 8. Function demonstration

function showFunction() {

    alert("A function is a reusable block of code.");
}

document.getElementById("functionBtn")
.addEventListener("click", showFunction);


// 9. Event handling

document.getElementById("eventBtn")
.addEventListener("click", function() {

    alert("Button click event handled successfully!");
});


// 10. Event trigger

document.getElementById("triggerBtn")
.addEventListener("click", function() {

    alert("You triggered an event by clicking this button.");
});


// 11. Popup boxes

document.getElementById("alertBtn")
.addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");
});


document.getElementById("confirmBtn")
.addEventListener("click", function() {

    let result = confirm("Do you want to continue?");

    if (result) {
        alert("You selected OK.");
    } else {
        alert("You selected Cancel.");
    }
});


document.getElementById("promptBtn")
.addEventListener("click", function() {

    let name = prompt("Enter your name:");

    if (name && name.trim() !== "") {

        studentName = name.trim();

        alert("Welcome, " + studentName + "!");

    } else {

        alert("Please enter a valid name.");
    }
});


// 12. Confirm order

function confirmOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    let name = prompt("Enter your name:");

    if (!name || name.trim() === "") {

        alert("Please enter your name.");

        return;
    }

    alert(
        "Thank you, " + name +
        "! Your order has been placed successfully."
    );

    cart = [];

    displayCart();
}


// 13. Load menu when page opens

displayFoodItems();

displayCart();
// ==========================================
// 1. VARIABLES AND SCOPE
// ==========================================

// Global scope
var college = "RGUKT Nuzvid";

// Function to demonstrate variables
function showVariables() {

    var student = "Anushka";

    let course = "CSE";

    const year = "Second Year";

    document.getElementById("variableOutput").innerHTML =
        "var: " + student +
        "<br>let: " + course +
        "<br>const: " + year +
        "<br>Global variable: " + college;
}


// Function to demonstrate scope
function showScope() {

    let message = "I am inside the outer function";

    function innerFunction() {

        document.getElementById("variableOutput").innerHTML =
            "Lexical Scope: " + message;
    }

    innerFunction();
}


// ==========================================
// 2. JAVASCRIPT FUNCTIONS
// ==========================================

// Function declaration
function addNumbers() {

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    let result = a + b;

    document.getElementById("functionOutput").innerHTML =
        "Function Declaration: " + result;
}


// Function expression
const multiplyNumbers = function() {

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    let result = a * b;

    document.getElementById("functionOutput").innerHTML =
        "Function Expression: " + result;
};


// Arrow function
const arrowFunction = () => {

    let a = Number(document.getElementById("num1").value);

    let b = Number(document.getElementById("num2").value);

    let result = a - b;

    document.getElementById("functionOutput").innerHTML =
        "Arrow Function (Subtraction): " + result;
};


// ==========================================
// 3. JAVASCRIPT EVENTS
// ==========================================

// Click event
document.getElementById("clickEvent")
.addEventListener("click", function() {

    document.getElementById("eventOutput").innerHTML =
        "You clicked the button!";
});


// Double click event
document.getElementById("doubleClickEvent")
.addEventListener("dblclick", function() {

    document.getElementById("eventOutput").innerHTML =
        "You double-clicked the button!";
});


// Mouse over event
document.getElementById("mouseEvent")
.addEventListener("mouseover", function() {

    document.getElementById("eventOutput").innerHTML =
        "Mouse is over the button!";
});


// Keyboard event
document.getElementById("keyboardEvent")
.addEventListener("keyup", function() {

    document.getElementById("eventOutput").innerHTML =
        "You typed: " +
        this.value;
});


// ==========================================
// 4. EVENT TRIGGERS AND HANDLING
// ==========================================

const normalButton =
    document.getElementById("normalTrigger");


// Add event listener
function normalEvent() {

    document.getElementById("triggerOutput").innerHTML =
        "Event listener executed successfully!";
}

normalButton.addEventListener("click", normalEvent);


// Trigger an event using JavaScript
function triggerProgrammatically() {

    normalButton.click();

}


// Remove event listener
function removeClickEvent() {

    normalButton.removeEventListener("click", normalEvent);

    document.getElementById("triggerOutput").innerHTML =
        "Click event listener has been removed!";
}