/* =========================================

   ALWSTRONG WEBSITE — MAIN JAVASCRIPT

========================================= */

/* =========================================

   1. SHOPPING CART

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    let cart = [];

    try {

        cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (!Array.isArray(cart)) cart = [];

    } catch (error) {

        cart = [];

    }

    const cartCount = document.getElementById("cart-count");

    const addButtons = document.querySelectorAll(".add-to-cart");

    const cartItemsDiv = document.getElementById("cart-items");

    const totalDiv = document.getElementById("total");

    const discountInput = document.getElementById("discount");

    let discountApplied = false;

    function saveCart() {

        localStorage.setItem("cart", JSON.stringify(cart));

    }

    function updateCartCount() {

        if (cartCount) {

            cartCount.textContent = cart.length;

        }

    }

    function fireConfetti() {

        if (typeof confetti === "function") {

            confetti({

                particleCount: 100,

                spread: 70,

                origin: { y: 0.6 }

            });

        }

    }

    // Make confetti available to other website buttons

    window.fireConfetti = fireConfetti;

    // Add products to cart

    addButtons.forEach(button => {

        button.addEventListener("click", () => {

            const name = button.dataset.name;

            const price = Number(button.dataset.price);

            if (!name || !Number.isFinite(price)) return;

            cart.push({ name, price });

            saveCart();

            updateCartCount();

            alert(`${name} added to cart 🛒`);

            renderCart();

        });

    });

    // Display cart

    function renderCart() {

        if (!cartItemsDiv) {

            updateCartCount();

            return;

        }

        cartItemsDiv.innerHTML = "";

        let total = 0;

        if (cart.length === 0) {

            cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";

            if (totalDiv) {

                totalDiv.textContent = "Total: $0";

            }

            updateCartCount();

            return;

        }

        cart.forEach((item, index) => {

            total += Number(item.price);

            const div = document.createElement("div");

            div.className = "cart-item";

            const itemText = document.createElement("p");

            itemText.textContent =

                `${item.name} — $${Number(item.price).toFixed(2)}`;

            const removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", () => {

                removeItem(index);

            });

            div.appendChild(itemText);

            div.appendChild(removeButton);

            cartItemsDiv.appendChild(div);

        });

        if (discountApplied) {

            total *= 0.9;

        }

        if (totalDiv) {

            totalDiv.textContent = "Total: $" + total.toFixed(2);

        }

        updateCartCount();

    }

    // Remove product

    function removeItem(index) {

        cart.splice(index, 1);

        saveCart();

        renderCart();

    }

    window.removeItem = removeItem;

    // Apply discount

    const discountBtn = document.getElementById("apply-discount");

    if (discountBtn) {

        discountBtn.addEventListener("click", () => {

            if (!discountInput) return;

            const code = discountInput.value.trim().toUpperCase();

            if (code === "TTMX26") {

                discountApplied = true;

                alert("Discount applied! 10% off ✅");

            } else {

                discountApplied = false;

                alert("Invalid discount code ❌");

            }

            renderCart();

        });

    }

    // Clear cart

    const clearBtn = document.getElementById("clear-cart");

    if (clearBtn) {

        clearBtn.addEventListener("click", () => {

            cart = [];

            discountApplied = false;

            localStorage.removeItem("cart");

            renderCart();

            alert("Cart cleared! 🛒");

        });

    }

    // WhatsApp checkout

    const placeOrderBtn = document.getElementById("place-order");

    if (placeOrderBtn) {

        placeOrderBtn.addEventListener("click", () => {

            if (cart.length === 0) {

                alert("Your cart is empty!");

                return;

            }

            let message = "🛒 *ALWSTRONG ORDER*\n\n";

            let total = 0;

            cart.forEach(item => {

                message += `• ${item.name} — $${Number(item.price).toFixed(2)}\n`;

                total += Number(item.price);

            });

            if (discountApplied) {

                total *= 0.9;

            }

            message += `\n*Total:* $${total.toFixed(2)}\n\nI’d like to place this order 💪`;

            const phoneNumber = "2348113388992";

            const whatsappURL =

                "https://wa.me/" +

                phoneNumber +

                "?text=" +

                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");

            cart = [];

            discountApplied = false;

            localStorage.removeItem("cart");

            renderCart();

        });

    }

    renderCart();

});

/* =========================================

   2. ABOUT SECTION AUTO-SCROLL

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".about-container");

    const content = document.querySelector(".about-scroll");

    // Stop safely if the elements don't exist

    if (!container || !content) return;

    let scrollPos = 0;

    const scrollSpeed = 0.9;

    let isPaused = false;

    let userScrolling = false;

    let isRestarting = false;

    const maxScroll = () =>

        Math.max(0, content.scrollHeight - container.clientHeight);

    // Pause on hover

    container.addEventListener("mouseenter", () => {

        isPaused = true;

    });

    container.addEventListener("mouseleave", () => {

        isPaused = false;

    });

    // Pause on touch

    container.addEventListener("touchstart", () => {

        isPaused = true;

    });

    container.addEventListener("touchend", () => {

        isPaused = false;

    });

    // Manual mouse-wheel scrolling

    container.addEventListener("wheel", (e) => {

        scrollPos += e.deltaY;

        userScrolling = true;

        scrollPos = Math.max(0, Math.min(scrollPos, maxScroll()));

        content.style.transform = `translateY(-${scrollPos}px)`;

    });

    function autoScroll() {

        if (!isPaused && !userScrolling && !isRestarting && maxScroll() > 0) {

            scrollPos += scrollSpeed;

            if (scrollPos >= maxScroll()) {

                scrollPos = maxScroll();

                isRestarting = true;

                setTimeout(() => {

                    scrollPos = 0;

                    content.style.transform = "translateY(0px)";

                    isRestarting = false;

                }, 20000);

            }

            content.style.transform = `translateY(-${scrollPos}px)`;

        }

        requestAnimationFrame(autoScroll);

    }

    autoScroll();

});

/* =========================================

   3. ANIMATED COLOR BENDS BACKGROUND

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("colorBends");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    function resizeCanvas() {

        canvas.width = window.innerWidth;

        canvas.height = window.innerHeight;

    }

    resizeCanvas();

    let t = 0;

    function animate() {

        t += 0.01;

        const gradient = ctx.createLinearGradient(

            Math.sin(t) * canvas.width,

            0,

            canvas.width,

            canvas.height

        );

        gradient.addColorStop(0, "black");

        gradient.addColorStop(0.5, "gray");

        gradient.addColorStop(1, "black");

        ctx.fillStyle = gradient;

        ctx.fillRect(0, 0, canvas.width, canvas.height);

        requestAnimationFrame(animate);

    }

    animate();

    window.addEventListener("resize", resizeCanvas);

});

/* =========================================

   4. COUNTDOWN TIMER

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const countdowns = document.querySelectorAll(".countdown");

    countdowns.forEach(countdown => {

        const targetDate = new Date(countdown.dataset.time).getTime();

        if (!Number.isFinite(targetDate)) {

            console.error("Invalid countdown date. Check data-time.");

            return;

        }

        const daysEl = countdown.querySelector(".days");

        const hoursEl = countdown.querySelector(".hours");

        const minutesEl = countdown.querySelector(".minutes");

        const secondsEl = countdown.querySelector(".seconds");

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {

            console.error("Countdown elements are missing.");

            return;

        }

        function updateCountdown() {

            const now = Date.now();

            const distance = targetDate - now;

            if (distance <= 0) {

                countdown.innerHTML =

                    "<h3 style='color:#7CFF8A;'>REGISTRATION CLOSED</h3>";

                clearInterval(timer);

                return;

            }

            const days = Math.floor(distance / 86400000);

            const hours = Math.floor((distance % 86400000) / 3600000);

            const minutes = Math.floor((distance % 3600000) / 60000);

            const seconds = Math.floor((distance % 60000) / 1000);

            daysEl.textContent = String(days).padStart(2, "0");

            hoursEl.textContent = String(hours).padStart(2, "0");

            minutesEl.textContent = String(minutes).padStart(2, "0");

            secondsEl.textContent = String(seconds).padStart(2, "0");

        }

        const timer = setInterval(updateCountdown, 1000);

        updateCountdown();

    });

});

/* =========================================

   5. MOTIVATIONAL QUOTES

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const quoteBox = document.getElementById("quote-box");

    if (!quoteBox) return;

    const quotes = [

        "Strength isn’t loud. It’s consistent.",

        "You survived 100% of your worst days.",

        "Pressure builds power.",

        "Every step forward is strength.",

        "Storms don’t break the strong—they reveal them.",

        "Endurance is strength in motion.",

        "Fall. Rise. Repeat. That’s strength.",

        "Strength is choosing to continue.",

        "You bend, but you don’t break.",

        "Quiet strength moves mountains."

    ];

    function changeQuote() {

        quoteBox.classList.add("fade-out");

        setTimeout(() => {

            const random = Math.floor(Math.random() * quotes.length);

            quoteBox.innerText = quotes[random];

            quoteBox.classList.remove("fade-out");

        }, 1000);

    }

    changeQuote();

    setInterval(changeQuote, 8000);

});

/* =========================================

   6. CHATBOX

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("chat-toggle");

    const chatbox = document.getElementById("chatbox");

    const input = document.getElementById("user-input");

    const messages = document.getElementById("chat-messages");

    if (toggle && chatbox) {

        toggle.addEventListener("click", () => {

            chatbox.style.display =

                chatbox.style.display === "flex" ? "none" : "flex";

        });

    }

    if (!input || !messages) return;

    const replies = [

        "Strength didn’t bring you this far to stop now.",

        "You are not stuck. You are building.",

        "Every step you take still counts.",

        "Rest if you must, but don’t quit.",

        "You’ve survived 100% of your worst days.",

        "This is not the end of your story.",

        "Pressure creates power. Stay with it.",

        "You’re closer than you think."

    ];

    function botReply() {

        return replies[Math.floor(Math.random() * replies.length)];

    }

    input.addEventListener("keypress", function(e) {

        if (e.key === "Enter" && input.value.trim() !== "") {

            const text = input.value.trim();

            const userMsg = document.createElement("div");

            userMsg.textContent = "You: " + text;

            messages.appendChild(userMsg);

            const botMsg = document.createElement("div");

            botMsg.textContent = "ALWSTRONG: " + botReply();

            setTimeout(() => {

                messages.appendChild(botMsg);

                messages.scrollTop = messages.scrollHeight;

            }, 500);

            input.value = "";

        }

    });

});

/* =========================================

   7. USD TO NAIRA CONVERSION

========================================= */

async function updateNairaPrice() {

    const usdElement = document.getElementById("usdAmount");

    const nairaElement = document.getElementById("nairaAmount");

    if (!usdElement || !nairaElement) return;

    const usdAmount = parseFloat(usdElement.textContent);

    if (!Number.isFinite(usdAmount)) {

        nairaElement.textContent = "—";

        return;

    }

    try {

        const response = await fetch(

            "https://api.frankfurter.dev/v2/rate/USD/NGN?providers=CBN"

        );

        if (!response.ok) {

            throw new Error("Exchange rate unavailable");

        }

        const data = await response.json();

        if (!Number.isFinite(data.rate)) {

            throw new Error("Invalid exchange rate");

        }

        const nairaAmount = usdAmount * data.rate;

        nairaElement.textContent =

            "₦" + Math.round(nairaAmount).toLocaleString("en-NG");

    } catch (error) {

        nairaElement.textContent = "—";

        console.error("Unable to fetch USD/NGN rate:", error);

    }

}

document.addEventListener("DOMContentLoaded", updateNairaPrice);

/* =========================================

   8. JOIN BUTTON CONFETTI

========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const joinButtons = document.querySelectorAll(

        "#join-league, .join-league, .join-btn, [data-confetti]"

    );

    joinButtons.forEach(button => {

        button.addEventListener("click", () => {

            if (typeof window.fireConfetti === "function") {

                window.fireConfetti();

            }

        });

    });

});