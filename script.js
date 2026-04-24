const timer = document.querySelector(".header__timer-extra")


const setTimer = () => {

    if (timer.textContent <= 100) {
        timer.textContent++

    } else {
        timer.textContent = 0
    }

    setTimeout(() => {
        setTimer()
    }, 1000);
}

setTimer()

food = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amount: 0,
        kcall: 500,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },

    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amount: 0,
        kcall: 650,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    },

    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amount: 0,
        kcall: 700,
        get calcSum() {
            return this.price * this.amount
        },
        get calcKcall() {
            return this.kcall * this.amount
        }
    }
}

const mainProductBtn = [...document.querySelectorAll(".main__product-btn")]

for (let i = 0; i < mainProductBtn.length; i++) {
    mainProductBtn[i].addEventListener('click', () => {
        prapare(mainProductBtn[i])
    })
}


const prapare = (item) => {
    const parent = item.closest(".main__product")
    const parentId = parent.getAttribute("id")
    const num = parent.querySelector(".main__product-num")
    const price = parent.querySelector(".main__product-price")
    const kcall = parent.querySelector(".main__product-kcall")
    const sym = item.getAttribute("data-symbol")
    let count = food[parentId].amount

    if (sym == "+") {
        count++
    } else if (sym == "-" && count > 0) {
        count--
    }

    food[parentId].amount = count
    num.textContent = count

    price.textContent = `${food[parentId].calcSum} sum`
    kcall.textContent = `${food[parentId].calcKcall} calories`


}

const mainProductInfo = [...document.querySelectorAll(".main__product-info")];
const view = document.querySelector(".view");
const mainProductImg = [...document.querySelectorAll(".main__product-img")];
const imgburger = document.querySelector(".imgburger")
const viewCloseBtn = document.querySelector(".view__close")

for (let i = 0; i < mainProductInfo.length; i++) {
    mainProductInfo[i].addEventListener("click", () => {
        let src = mainProductImg[i].getAttribute("src")
        view.classList.add("active")
        imgburger.removeAttribute("src")
        imgburger.setAttribute("src", src)

    })
}

viewCloseBtn.addEventListener("click", () => {
    view.classList.remove("active")
})

view.addEventListener("click", (evt) => {
    if (evt.target == evt.currentTarget) {
        view.classList.remove("active")
    }

})

const receipt = document.querySelector(".receipt")
const receiptWindow = document.querySelector(".receipt__window")
const receiptWindowOut = document.querySelector(".receipt__window-out")
const receiptWindowBbtn = document.querySelector(".receipt__window-btn")
const addCart = document.querySelector(".addCart")

addCart.addEventListener("click", () => {
    receipt.style.display = "block"

    setTimeout(() => {
        receipt.style.opacity = 1
    }, 150);


    let menu = "<b>Your Cart <br><br></b>"

    let totalPraice = 0
    let totalKcall = 0

    for (const key in food) {

        if (food[key].amount) {
            menu += `<b>${food[key].name}</b> <b>${food[key].amount}</b>X <b>${food[key].calcSum}</b> sum <b> ${food[key].calcKcall}</b> calories <br>`

            totalPraice += food[key].calcSum
            totalKcall += food[key].calcKcall

            receiptWindowOut.innerHTML = `${menu} <br><br> TotalPraice: <b>${totalPraice}</b> sum <br> TotalKcall: <b>${totalKcall}</b> calories`
        }

    }
})

receipt.addEventListener("click", (evt) => {
    if (evt.target == evt.currentTarget) {
        receipt.style.display = "none"

        setTimeout(() => {
            receipt.style.opacity = 0
        }, 200);
    }

})

receiptWindowBbtn.addEventListener("click", () => {
    location = "https://payme.uz/"
})