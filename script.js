

// Data:

// Foods Object:

let foods = JSON.parse(localStorage.getItem('foods')) || [
    {
        name: 'Talaye Coffee',
        price: 100,
        image_src: 'assets/images/food1.png',
    },
    {
        name: 'Pizza',
        price: 500,
        image_src: 'assets/images/food2.png',
    },
    {
        name: 'Ice Cream',
        price: 150,
        image_src: 'assets/images/food3.png',
    },
    {
        name: 'Nab Kharchang',
        price: 350,
        image_src: 'assets/images/food4.png',
    },
    {
        name: 'Kolocha',
        price: 200,
        image_src: 'assets/images/food5.png',
    },
    {
        name: 'Caik',
        price: 150,
        image_src: 'assets/images/food6.png',
    },
    {
        name: 'Burger',
        price: 120,
        image_src: 'assets/images/food7.png',
    },
    {
        name: 'Choopan Kabab',
        price: 250,
        image_src: 'assets/images/food8.png',
    },
    {
        name: 'Sahraey Meet',
        price: 450,
        image_src: 'assets/images/food9.png',
    },
    {
        name: 'Tanoory Meet',
        price: 400,
        image_src: 'assets/images/food10.png',
    },
    {
        name: 'Makrani',
        price: 300,
        image_src: 'assets/images/food11.png',
    },
    {
        name: 'Baryani',
        price: 200,
        image_src: 'assets/images/food12.png',
    },
]

// Orders Object:
let orders = JSON.parse(localStorage.getItem('orders')) || []

// Admin Orders Object:
let adminOrder = JSON.parse(localStorage.getItem('adminOrder')) || []

// Login Information:
let admin = {
    username: 'nawidtalaye',
    password: 'nawid123',
}


// Initialization:

const mainContainer = document.querySelector('#main-container')
const login = document.querySelector('#login')
const logout = document.querySelector('#logout')
const loginSection = document.querySelector('#login-section')
const goBack = document.querySelector('#back')
const usernameInput = document.querySelector('#username-input')
const passwordInput = document.querySelector('#password-input')
const loginBtn = document.querySelector('#login-btn')
const alarm = document.querySelector('#alarm')
const userChoice = document.querySelector('#user-choice')
const okBtn = document.querySelector('#ok-btn')
const cancelBtn = document.querySelector('#cancel-btn')
const searchInput = document.querySelector('#search-input')
const insertSection = document.querySelector('#insert-container')
const newFoodNameInput = document.querySelector('#food-name')
const newFoodPriceInput = document.querySelector('#food-price')
const newFoodImageInput = document.querySelector('#food-image')
const insertBtn = document.querySelector('#insert-food-btn')
const resetBtn = document.querySelector('#reset-food-btn')
const orderContainer = document.querySelector('#order-container')
const orderBtn = document.querySelector('#order-btn')
const closeOrderContainer = document.querySelector('#close-order-container')
const table = document.querySelector('#order-table')
const personName = document.querySelector('#name-input')
const personEmail = document.querySelector('#email-input')
const personText = document.querySelector('#textarea')
const resetText = document.querySelector('#reset')
const sendText = document.querySelector('#send')
const adminOrderContainer = document.querySelector('#admin-container')
const adminTable = document.querySelector('#admin-table')



// Logic & Functions:

// Food Cards:

const foodsRendered = (item) => {

    // creating Cards:
    const foodCards = item.map((element, index) => {
        return `
            <div class="cards">
                <div class="img-cards">
                    <img class="images" src=${element.image_src} alt="${element.name}" title="${element.name}">
                </div>
                <div class="info-cards">
                    <h2 class="titles" title="${element.name}">${element.name}</h2>
                    <h3 class="prices" title=${element.price}>${element.price} AFN</h3>
                </div>
                <div class="buy-cards">
                    <button data-index=${index} class="buy-btns" title="Buy">Buy</button>
                </div>
                <p data-index=${index} class="delete-btn">❌</p>
            </div>
        `
    }).join('')
    document.querySelector('#foods-cards').innerHTML = foodCards

    // Adding Section:
    const addBtns = document.querySelectorAll('.buy-btns')
    addBtns.forEach((element) => {
        element.addEventListener('click', () => {
            let foodIndex = element.getAttribute('data-index')
            let elementFood = foods[foodIndex]
            let quantityPrompt = prompt('Enter The Quantity You Buy: ')
            if (!isNaN(quantityPrompt) && quantityPrompt > 0) {

                // Adding To Order Section:
                let newOrder = {
                    name: elementFood.name,
                    quantity: quantityPrompt,
                    price: elementFood.price,
                    total: Number(quantityPrompt) * Number(elementFood.price)
                }
                orders.push(newOrder)
                localStorage.setItem('orders', JSON.stringify(orders))
                orderContainer.style.display = 'flex'
                setTimeout(() => {
                    orderContainer.style.display = 'none'
                }, 5000)
                ordersRendered()

                // Adding To Admin Order Section:
                let newOrderAdmin = {
                    name: elementFood.name,
                    quantity: quantityPrompt,
                    price: elementFood.price,
                    total: Number(quantityPrompt) * Number(elementFood.price),
                    done: false
                }
                adminOrder.push(newOrderAdmin)
                localStorage.setItem('adminOrder', JSON.stringify(adminOrder))
                adminOrderRendered()
            }
            else {
                alert('Enter a valid number❗')
            }

        })
    })

    // Deleting Food Carda Section:
    const deleteBtns = document.querySelectorAll('.delete-btn')
    deleteBtns.forEach((element) => {
        element.addEventListener('click', () => {
            let myIndex = element.getAttribute('data-index')
            foods.splice(myIndex, 1)
            localStorage.setItem('foods', JSON.stringify(foods))
            document.querySelectorAll('.delete-btn').forEach((element) => {
                element.style.display = 'block'
            })
            foodsRendered(foods)
        })
    })
}
foodsRendered(foods)


// Order Logic:

const ordersRendered = () => {

    // Creating Order Table:
    let orderCards = orders.map((element, index) => {
        return `
            <tr>
                <td>${Number(index) + Number(1)}</td>
                <td>${element.name}</td>
                <td>${element.quantity}</td>
                <td>${element.price}</td>
                <td>${element.total}</td>
                <td class="delete-order-btns" data-index=${index}>❌</td>
            </tr>
        `
    }).join('')
    let rows = `
        <tr>
            <th>No</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Delete</th>
        </tr>
    `
    table.innerHTML = rows + orderCards

    // Deleting Order Cards:
    const deleteOrderBtns = document.querySelectorAll('.delete-order-btns')
    deleteOrderBtns.forEach((element) => {
        element.addEventListener('click', () => {
            let deleteIndex = element.getAttribute('data-index')
            orders.splice(deleteIndex, 1)
            localStorage.setItem('orders', JSON.stringify(orders))
            ordersRendered()
        })
    })
}
ordersRendered()


// Admin Order Logic

const adminOrderRendered = () => {

    // Creating Admin Order Table:
    let adminCards = adminOrder.map((element, index) => {
        return `
            <tr>
                <td>${index + 1}</td>
                <td>${element.name}</td>
                <td>${element.quantity}</td>
                <td>${element.price}</td>
                <td>${element.total}</td>
                <td>
                    <input 
                        class="check-admin-btns" 
                        data-index="${index}" 
                        type="checkbox"
                        ${element.done ? "checked" : ""}
                    >
                </td>
                <td class="delete-admin-btns" data-index="${index}">❌</td>
            </tr>
        `
    }).join('');

    let adminRows = `
        <tr>
            <th>No</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
            <th>Check</th>
            <th>Delete</th>
        </tr>
    `;

    adminTable.innerHTML = adminRows + adminCards;

    // Admin Order Food Check
    const checkAdminOrderBtns = document.querySelectorAll('.check-admin-btns');
    checkAdminOrderBtns.forEach((element) => {
        element.addEventListener('click', () => {
            let index = element.getAttribute('data-index');
            adminOrder[index].done = element.checked;
            localStorage.setItem('adminOrder', JSON.stringify(adminOrder));
            adminOrderRendered();
        });
    });

    const deleteAdminOrderBtns = document.querySelectorAll('.delete-admin-btns')
    deleteAdminOrderBtns.forEach((element) => {
        element.addEventListener('click', () => {
            let deleteAdminIndex = element.getAttribute('data-index')
            if (adminOrder[deleteAdminIndex].done) {
                adminOrder.splice(deleteAdminIndex, 1)
                localStorage.setItem('adminOrder', JSON.stringify(adminOrder))
                adminOrderRendered()
            }
        })
    })
};

adminOrderRendered();


// Events:

// Login Events:
login.addEventListener('click', () => {
    mainContainer.style.display = 'none'
    orderContainer.style.display = 'none'
    loginSection.style.display = 'flex'
})

// Go Back Events:
goBack.addEventListener('click', () => {
    mainContainer.style.display = 'flex'
    loginSection.style.display = 'none'
    alarm.style.display = 'none'
    usernameInput.value = ''
    passwordInput.value = ''
})

// Login Btn Events:
loginBtn.addEventListener('click', () => {
    if (usernameInput.value == admin.username && passwordInput.value == admin.password) {
        loginSection.style.display = 'none'
        mainContainer.style.display = 'flex'
        insertSection.style.display = 'flex'
        adminOrderContainer.style.display = 'flex'
        alarm.style.display = 'none'
        usernameInput.value = ''
        passwordInput.value = ''
        login.style.display = 'none'
        logout.style.display = 'block'
        document.querySelectorAll('.delete-btn').forEach((element) => {
            element.style.display = 'block'
        })
    } else {
        alarm.style.display = 'block'
    }
})

// Logout Events:
logout.addEventListener('click', () => {
    userChoice.style.display = 'block'
    mainContainer.style.filter = 'blur(5px)'
    orderContainer.style.display = 'none'
})

// Logout Ok Events:
okBtn.addEventListener('click', () => {
    userChoice.style.display = 'none'
    mainContainer.style.filter = 'blur(0px)'
    insertSection.style.display = 'none'
    login.style.display = 'block'
    logout.style.display = 'none'
    adminOrderContainer.style.display = 'none'
    document.querySelectorAll('.delete-btn').forEach((element) => {
        element.style.display = 'none'
    })
})

// Logout Cancel Events:
cancelBtn.addEventListener('click', () => {
    userChoice.style.display = 'none'
    mainContainer.style.filter = 'blur(0px)'
})

// Search Logic:
searchInput.addEventListener('keyup', () => {
    const filterFood = foods.filter((element) => {
        const lowerFood = element.name.toLowerCase()
        const lowerSearch = searchInput.value.toLowerCase()
        return lowerFood.includes(lowerSearch)
    })
    foodsRendered(filterFood)
    if (logout.style.display == 'block') {
        document.querySelectorAll('.delete-btn').forEach((element) => {
            element.style.display = 'block'
        })
    }
})

// Reset New Food Events:
resetBtn.addEventListener('click', () => {
    newFoodNameInput.value = ''
    newFoodPriceInput.value = ''
    newFoodImageInput.value = ''
})

// Insert New Food Events:
insertBtn.addEventListener('click', () => {
    if (newFoodNameInput.value != '' && newFoodPriceInput.value != '') {
        let newFood = {
            name: newFoodNameInput.value,
            price: newFoodPriceInput.value,
            image_src: newFoodImageInput.value
        }
        foods.push(newFood)
        localStorage.setItem('foods', JSON.stringify(foods))
        foodsRendered(foods)
        document.querySelectorAll('.delete-btn').forEach((element) => {
            element.style.display = 'block'
        })
    }
})

// Order Events:
orderBtn.addEventListener('click', () => {
    orderContainer.style.display = 'flex'
})

// Close Order Section Events:
closeOrderContainer.addEventListener('click', () => {
    orderContainer.style.display = 'none'
})

// Reset Text Events:
resetText.addEventListener('click', () => {
    personName.value = ''
    personEmail.value = ''
    personText.value = ''
})

// Send Text Events:
sendText.addEventListener('click', () => {
    if (
        personName.value != '' &&
        personEmail.value != '' &&
        personText.value != ''
    ) {
        document.querySelector('#person-name').innerHTML = `Mr.${personName.value}`
        document.querySelector('#focus').innerHTML = `We know your email "${personEmail.value}". We will focus on your suggetation "${personText.value}".`
        document.querySelector('#thank').innerHTML = `Thank you for your suggestion Mr.${personName.value}.🙏😊`
        orderContainer.style.display = 'flex'
        setTimeout(() => {
            orderContainer.style.display = 'none'
        }, 5000)
    }
})

// End of Code. 
