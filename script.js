/* =====================================================
   MA ESSENTIALS — LUXURY WATCH STORE
   script.js
===================================================== */

"use strict";

/* =====================================================
   GLOBAL STATE
===================================================== */

let cart = JSON.parse(localStorage.getItem("maEssentialsCart")) || [];


/* =====================================================
   DOM ELEMENTS
===================================================== */

const body = document.body;

const header = document.querySelector(".header");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

const searchBtn = document.getElementById("searchBtn");
const searchOverlay = document.getElementById("searchOverlay");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const continueShopping = document.getElementById("continueShopping");

const productModal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");

const backTop = document.getElementById("backTop");

const newsletterForm = document.getElementById("newsletterForm");


/* =====================================================
   HELPERS
===================================================== */

function formatPrice(price) {
    return new Intl.NumberFormat("en-PK").format(price);
}


function saveCart() {
    localStorage.setItem(
        "maEssentialsCart",
        JSON.stringify(cart)
    );
}


function lockBody() {
    body.classList.add("no-scroll");
}


function unlockBody() {
    body.classList.remove("no-scroll");
}


/* =====================================================
   HEADER SCROLL
===================================================== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    if (window.scrollY > 500) {
        backTop.classList.add("visible");
    } else {
        backTop.classList.remove("visible");
    }

});


/* =====================================================
   MOBILE MENU
===================================================== */

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        mainNav.classList.toggle("open");

        const icon = menuToggle.querySelector("i");

        if (mainNav.classList.contains("open")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}


/* Close mobile menu when clicking a link */

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        const icon = menuToggle?.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

});


/* =====================================================
   SEARCH
===================================================== */

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        searchOverlay.classList.add("active");

        lockBody();

        setTimeout(() => {
            searchInput?.focus();
        }, 300);

    });

}


if (closeSearch) {

    closeSearch.addEventListener("click", closeSearchOverlay);

}


function closeSearchOverlay() {

    searchOverlay.classList.remove("active");

    unlockBody();

    if (searchInput) {
        searchInput.value = "";
    }

}


/* Close search with Escape */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeSearchOverlay();

        closeCartDrawer();

        closeProductModal();

    }

});


/* Search products */

if (searchInput) {

    searchInput.addEventListener("input", () => {

        const query =
            searchInput.value
                .trim()
                .toLowerCase();

        const products =
            document.querySelectorAll(".product-card");

        products.forEach(product => {

            const text =
                product.textContent.toLowerCase();

            if (!query || text.includes(query)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

}


/* =====================================================
   CART
===================================================== */

function openCartDrawer() {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    lockBody();

}


function closeCartDrawer() {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    unlockBody();

}


if (cartBtn) {

    cartBtn.addEventListener(
        "click",
        openCartDrawer
    );

}


if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartDrawer
    );

}


if (cartOverlay) {

    cartOverlay.addEventListener(
        "click",
        closeCartDrawer
    );

}


if (continueShopping) {

    continueShopping.addEventListener(
        "click",
        closeCartDrawer
    );

}


/* =====================================================
   ADD TO CART
===================================================== */

document.addEventListener("click", event => {

    const button =
        event.target.closest(".add-cart");

    if (!button) return;


    const name =
        button.dataset.name;

    const price =
        Number(button.dataset.price);


    if (!name || !price) return;


    addToCart(name, price);


    button.innerHTML =
        '<i class="fa-solid fa-check"></i> ADDED';

    button.style.color = "#25d366";


    setTimeout(() => {

        button.innerHTML =
            "ADD TO CART";

        button.style.color = "";

    }, 1200);

});


function addToCart(name, price, image = null) {

    const existing =
        cart.find(item => item.name === name);


    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            id: Date.now(),

            name: name,

            price: price,

            quantity: 1,

            image: image

        });

    }


    saveCart();

    updateCart();


    /* Open cart automatically */

    openCartDrawer();

}


/* =====================================================
   UPDATE CART
===================================================== */

function updateCart() {

    if (!cartItems) return;


    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const totalPrice =
        cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );


    cartCount.textContent =
        totalItems;


    cartTotal.textContent =
        `PKR ${formatPrice(totalPrice)}`;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <p>
                    Your cart is empty.
                </p>

                <button id="continueShopping">
                    Continue Shopping
                </button>

            </div>

        `;


        document
            .getElementById("continueShopping")
            ?.addEventListener(
                "click",
                closeCartDrawer
            );

        return;
    }


    cartItems.innerHTML =
        cart.map(item => {

            const fallbackImage =
                "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=300&q=80";


            return `

                <div
                    class="cart-item"
                    data-id="${item.id}"
                >

                    <div class="cart-item-image">

                        <img
                            src="${item.image || fallbackImage}"
                            alt="${item.name}"
                        >

                    </div>


                    <div class="cart-item-info">

                        <h4>
                            ${item.name}
                        </h4>

                        <span class="cart-item-price">
                            PKR ${formatPrice(item.price)}
                        </span>


                        <div
                            style="
                                display:flex;
                                align-items:center;
                                gap:12px;
                                margin-top:10px;
                            "
                        >

                            <button
                                class="quantity-minus"
                                data-id="${item.id}"
                                style="
                                    width:25px;
                                    height:25px;
                                    border:1px solid #444;
                                    background:transparent;
                                    color:#fff;
                                "
                            >
                                −
                            </button>


                            <span
                                style="
                                    font-size:10px;
                                    color:#c9a45c;
                                "
                            >
                                ${item.quantity}
                            </span>


                            <button
                                class="quantity-plus"
                                data-id="${item.id}"
                                style="
                                    width:25px;
                                    height:25px;
                                    border:1px solid #444;
                                    background:transparent;
                                    color:#fff;
                                "
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <button
                        class="cart-remove"
                        data-id="${item.id}"
                        aria-label="Remove item"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            `;

        }).join("");

}


/* =====================================================
   CART QUANTITY
===================================================== */

document.addEventListener("click", event => {

    const plus =
        event.target.closest(".quantity-plus");

    const minus =
        event.target.closest(".quantity-minus");

    if (plus) {

        const id =
            Number(plus.dataset.id);

        const item =
            cart.find(item => item.id === id);

        if (item) {

            item.quantity += 1;

            saveCart();

            updateCart();

        }

    }


    if (minus) {

        const id =
            Number(minus.dataset.id);

        const item =
            cart.find(item => item.id === id);

        if (item) {

            item.quantity -= 1;


            if (item.quantity <= 0) {

                cart =
                    cart.filter(
                        item => item.id !== id
                    );

            }


            saveCart();

            updateCart();

        }

    }

});


/* =====================================================
   REMOVE FROM CART
===================================================== */

document.addEventListener("click", event => {

    const remove =
        event.target.closest(".cart-remove");

    if (!remove) return;


    const id =
        Number(remove.dataset.id);


    cart =
        cart.filter(
            item => item.id !== id
        );


    saveCart();

    updateCart();

});


/* =====================================================
   CART CHECKOUT
===================================================== */

const checkoutBtn =
    document.querySelector(".checkout-btn");


if (checkoutBtn) {

    checkoutBtn.addEventListener(
        "click",
        () => {

            if (cart.length === 0) {

                alert(
                    "Your cart is empty. Please add a watch first."
                );

                return;

            }


            const total =
                cart.reduce(
                    (sum, item) =>
                        sum + item.price * item.quantity,
                    0
                );


            const message =
                cart
                    .map(item =>
                        `${item.name} x ${item.quantity} — PKR ${formatPrice(item.price * item.quantity)}`
                    )
                    .join("\n");


            const whatsappMessage =
                `Hello MA Essentials,%0A%0AI would like to order:%0A%0A${encodeURIComponent(message)}%0A%0ATotal: PKR ${formatPrice(total)}%0A%0APlease confirm my order.`;


            /*
                CHANGE THIS NUMBER
                TO YOUR REAL WHATSAPP NUMBER
            */

            const whatsappNumber =
                "923000000000";


            window.open(
                `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
                "_blank"
            );

        }
    );

}


/* =====================================================
   WISHLIST
===================================================== */

document.addEventListener("click", event => {

    const wishlist =
        event.target.closest(".wishlist");

    if (!wishlist) return;


    wishlist.classList.toggle("liked");


    const icon =
        wishlist.querySelector("i");


    if (
        wishlist.classList.contains("liked")
    ) {

        icon.classList.remove(
            "fa-regular"
        );

        icon.classList.add(
            "fa-solid"
        );

    } else {

        icon.classList.remove(
            "fa-solid"
        );

        icon.classList.add(
            "fa-regular"
        );

    }

});


/* =====================================================
   PRODUCT FILTER
===================================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const featuredProducts =
    document.querySelectorAll(
        "#featuredProducts .product-card"
    );


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            const filter =
                button.dataset.filter;


            featuredProducts.forEach(product => {

                const category =
                    product.dataset.category;


                if (
                    filter === "all" ||
                    category === filter
                ) {

                    product.style.display = "";

                    setTimeout(() => {

                        product.style.opacity = "1";

                    }, 10);

                } else {

                    product.style.opacity = "0";

                    setTimeout(() => {

                        product.style.display = "none";

                    }, 200);

                }

            });

        }
    );

});


/* =====================================================
   QUICK VIEW
===================================================== */

const productData = {

    "Royal Black Chronograph": {

        price: 12999,

        image:
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85"

    },


    "Classic Silver Elite": {

        price: 10999,

        image:
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"

    },


    "Imperial Gold": {

        price: 14999,

        image:
            "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85"

    },


    "Ocean Blue Automatic": {

        price: 13499,

        image:
            "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=85"

    }

};


document.addEventListener("click", event => {

    const button =
        event.target.closest(".quick-view");

    if (!button) return;


    const name =
        button.dataset.product;


    const product =
        productData[name];


    if (!product) return;


    modalTitle.textContent =
        name;


    modalPrice.textContent =
        `PKR ${formatPrice(product.price)}`;


    modalImage.src =
        product.image;


    modalImage.alt =
        name;


    productModal.classList.add("active");

    lockBody();


    const modalAdd =
        document.querySelector(".modal-add");


    modalAdd.onclick = () => {

        addToCart(
            name,
            product.price,
            product.image
        );

        closeProductModal();

    };

});


/* =====================================================
   CLOSE PRODUCT MODAL
===================================================== */

function closeProductModal() {

    productModal.classList.remove("active");

    unlockBody();

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeProductModal
    );

}


if (productModal) {

    productModal.addEventListener(
        "click",
        event => {

            if (
                event.target === productModal
            ) {

                closeProductModal();

            }

        }
    );

}


/* =====================================================
   NEWSLETTER
===================================================== */

if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const input =
                newsletterForm.querySelector(
                    "input"
                );


            const email =
                input.value.trim();


            if (!email) return;


            const button =
                newsletterForm.querySelector(
                    "button"
                );


            button.innerHTML =
                '<i class="fa-solid fa-check"></i> SUBSCRIBED';


            button.style.color =
                "#25d366";


            input.value = "";


            setTimeout(() => {

                button.innerHTML =
                    'JOIN US <i class="fa-solid fa-arrow-right"></i>';

                button.style.color = "";

            }, 3000);

        }
    );

}


/* =====================================================
   BACK TO TOP
===================================================== */

if (backTop) {

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =====================================================
   SMOOTH ANCHOR LINKS
===================================================== */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(link => {

    link.addEventListener(
        "click",
        event => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) return;


            const target =
                document.querySelector(
                    targetId
                );


            if (!target) return;


            event.preventDefault();


            const headerHeight =
                header?.offsetHeight || 0;


            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;


            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        }
    );

});


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(
    ".product-card, .collection-card, .testimonial, .feature"
);


revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =====================================================
   IMAGE ERROR FALLBACK
===================================================== */

document.addEventListener(
    "error",
    event => {

        if (
            event.target.tagName !== "IMG"
        ) return;


        event.target.style.background =
            "#171717";

    },
    true
);


/* =====================================================
   INITIALIZE
===================================================== */

updateCart();


console.log(
    "MA Essentials Luxury Store loaded successfully."
);
