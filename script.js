// ================= LOADER - FORCE HIDE =================
// Turant hide karo - koi bhi cheez rok nahi sakti
document.addEventListener("DOMContentLoaded", function () {
    setTimeout(function () {
        const loader = document.getElementById("loader");
        if (loader) loader.style.display = "none";
    }, 800);
});

window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
});

// Extra safety - 2 second baad force hide
setTimeout(function () {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}, 2000);


// ================= CONTACT FORM =================
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = this.querySelector("input[type=text]").value;
        const phone = this.querySelector("input[type=tel]").value;
        const test = this.querySelector("select").value;

        try {
            const res = await fetch("http://localhost:7000/save", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phone, test })
            });
            alert(await res.text());
            this.reset();
        } catch {
            alert("Server chal nahi raha ❌ — node server.js run karo");
        }
    });
});


// ================= BOOKING FORM =================
document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingFormNew");
    if (!bookingForm) return;

    bookingForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("b_name").value;
        const phone = document.getElementById("b_phone").value;
        const test = document.getElementById("b_test").value;
        const date = document.getElementById("b_date").value;
        const time = document.getElementById("b_time").value;

        try {
            const res = await fetch("http://localhost:7000/booking", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, phone, test, date, time })
            });
            alert(await res.text());
            this.reset();
        } catch {
            alert("Server chal nahi raha ❌ — node server.js run karo");
        }
    });
});


// ================= PACKAGE → BOOKING FORM AUTO-FILL =================
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".book-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            const selectedPackage = this.getAttribute("data-test");
            const form = document.getElementById("bookingFormNew");
            if (form) form.scrollIntoView({ behavior: "smooth" });
            const select = document.getElementById("b_test");
            if (select) select.value = selectedPackage;
            alert(selectedPackage + " selected ✅ Fill details below");
        });
    });
});


// ================= FEEDBACK SUBMIT =================
document.addEventListener("DOMContentLoaded", function () {
    const feedbackForm = document.getElementById("feedbackForm");
    if (!feedbackForm) return;

    feedbackForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = this.querySelector("input").value;
        const message = this.querySelector("textarea").value;

        try {
            await fetch("http://localhost:7000/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, message })
            });
            this.reset();
            loadFeedback();
        } catch {
            alert("Server chal nahi raha ❌");
        }
    });

    // Page load pe feedback load karo
    loadFeedback();
});


// ================= LOAD FEEDBACK =================
async function loadFeedback() {
    const container = document.getElementById("feedbackList");
    if (!container) return;

    try {
        const res = await fetch("http://localhost:7000/feedback");
        const data = await res.json();

        container.innerHTML = "";

        if (data.length === 0) {
            container.innerHTML = "<p style='color:white;text-align:center;'>No feedback yet.</p>";
            return;
        }

        data.slice().reverse().forEach(item => {
            container.innerHTML += `
                <div class="feedback-card">
                    <h6>${item.name}</h6>
                    <p>${item.message}</p>
                </div>
            `;
        });

    } catch {
        // Server nahi chala toh silently ignore — loader block nahi hoga
        if (container) container.innerHTML = "";
    }
}


// ================= TEST SEARCH =================
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("searchTest");
    const testList = document.getElementById("testList");

    if (!searchInput || !testList) return;

    searchInput.addEventListener("keyup", function () {
        const value = this.value.toLowerCase();
        const items = testList.getElementsByTagName("li");

        for (let i = 0; i < items.length; i++) {
            const text = items[i].innerText.toLowerCase();
            items[i].style.display = text.includes(value) ? "block" : "none";
        }
    });
});


// ================= RAZORPAY PAYMENT =================
async function startPayment() {
    try {
        const res = await fetch("http://localhost:7000/create-order", { method: "POST" });
        const data = await res.json();

        const options = {
            key: "YOUR_KEY_ID",
            amount: data.amount,
            currency: "INR",
            name: "SN Diagnostics",
            description: "Test Booking Payment",
            order_id: data.id,
            handler: async function (response) {
                alert("Payment Successful ✅");
                await fetch("http://localhost:7000/booking", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        ...window.tempBookingData,
                        paymentId: response.razorpay_payment_id
                    })
                });
            }
        };

        const rzp = new Razorpay(options);
        rzp.open();
    } catch {
        alert("Payment error ❌");
    }
}