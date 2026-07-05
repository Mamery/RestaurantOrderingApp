
import { menuArray } from './data.js'


const personDetailsEl = document.getElementById("personDetails-modal")
const personDetailsModalCloseBtnEl = document.getElementById("personDetails-modal-close-btn")
const personDetailsModalInnerEl = document.getElementById("personDetails-modal-inner")
const completeOrderBtnEl = document.getElementById("complete-button")

renderMenu()

let orderArray = []

//BUTTONS
const buttons = document.querySelectorAll(".selectedFood")


buttons.forEach(button => {
    button.addEventListener("click", function (e) {
        const food = menuArray.find((item) => item.id === Number(e.target.dataset.share))
        orderArray.push(food)
        renderOrders()

    })
})


const findElToBeRemoved = document.getElementById("orderSection")

findElToBeRemoved
    .addEventListener('click', function (e) {

        if (!e.target.classList.contains("order-remove")) {
            return

        }

        const index = Number(e.target.dataset.index)

        orderArray.splice(index, 1)

        renderOrders()

    })

document.addEventListener('click', renderModal)

personDetailsModalCloseBtnEl.addEventListener('click', function () {
    closeModal()
})


document.addEventListener('click', function (e) {
    if (e.target.id === "payButton") {
        renderThanks()
    }

})

function renderMenu() {
    const newMenuArray = menuArray.map((foo) => {
        return `
<div class="menu-item">
    <img src="${foo.image}" class="menu-image" alt="kedjenou">
    <div class="menu-item-content">
        <h3>${foo.name}</h3>
        <p class="menu-item-description">
            ${foo.presentation}
        </p>  
        <div class="food-rating">
             <i class="fa-regular fa-star note" data-rating="1" data-id="${foo.id}"></i>
             <i class="fa-regular fa-star note" data-rating="2" data-id="${foo.id}"></i>
             <i class="fa-regular fa-star note" data-rating="3" data-id="${foo.id}"></i>
             <i class="fa-regular fa-star note" data-rating="4" data-id="${foo.id}"></i>
             <i class="fa-regular fa-star note" data-rating="5" data-id="${foo.id}"></i>
        </div>
        <div class="food-footer">
              <span class= "food-price">${foo.price}</span>
              <button class="selectedFood" data-share="${foo.id}">+<span class="visually-hidden>Add pizza</span></button>
        <div>
    </div>    
</div>

<div class="border"></div>
`
    })

    document.getElementById("menuSection").innerHTML =
        newMenuArray.join('')
}

function renderOrders() {
    const orderHTML = orderArray.map((item, index) => {

        return `
<div class = "order-container">
          
    <div class="menu-order">
          <img src="${item.image}" class="product-image" alt="ordered item">
          <div class = "product-details">
              <h3 class="product-name">${item.name}</h3>
              <p class="order-remove" id="order-remove" data-share=${index.id}>remove</p>
              <p class = "product-price">${item.price}</p>
          </div>   
    </div>
   
</div>
        `
    })

    const border = ` <div class="border"></div> `

    const totalPrice = orderArray.reduce((total, curentElement) => {

        return total + curentElement.price
    }, 0)

    const total = `<div class="order-total" id="orderSection">
            <span>Total</span>
            <span >${totalPrice} kr</span>

        </div>`

    const button = `<button class="complete-button" 
    id="complete-button" data-share="complete-order">Complete order</button>`

    const header = `<h1 class="page-title">My Order</h1>  `

    if (orderArray.length === 0) {

        document.getElementById("orderSection").innerHTML = " "
    }

    else if (orderArray.length > 0) {

        document.getElementById("orderSection").innerHTML = header + orderHTML + border + total + button
    }

}

function renderModal() {
    document.addEventListener('click', function (e) {


        if (e.target.id !== "complete-button") {
            return
        }

        personDetailsModalInnerEl.innerHTML = `

            <form>
                <input type="text" class="modalInput" id="enterName" name="enterName" placeholder="Enter your name" required>
                <input type="number" class="modalInput" id="enterCard" name="astronautEmail" placeholder="Enter card number"
                    required>
                <input type="number" class="modalInput" id="enterCvv" name="astronautEmail" placeholder="Enter CVV " required>
                <button type="button" id="payButton">Pay</button>
            </form>
            
            `
        personDetailsEl.style.display = "flex"

    })

}

function renderThanks() {

    const thanks = ` <p class="thanks">Thanks, James Your order is on its way!</p>`

    document.getElementById("thankSection").innerHTML = thanks
    document.getElementById("orderSection").innerHTML = " "
    document.getElementById("menuSection").innerHTML = " "

    closeModal()

}

function closeModal() {
    personDetailsEl.style.display = 'none'
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains("note"))
        e.target.style.color = "blue"

})