let menuBar = document.querySelector('#menuBar');
let navLink = document.querySelector('.navLink');

if (menuBar && navLink) {
    menuBar.onclick = () => {
        navLink.classList.toggle('active');
    };
}

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const menuBar = document.getElementById("menuBar");
    const navbar = document.querySelector(".navLink");
    if (menuBar && navbar) {
        menuBar.addEventListener("click", () => {
            navbar.classList.toggle("active");
            menuBar.classList.toggle("bx-x");
        });
    }

    // 2. Global Header Search Modal
    const headerSearchIcon = document.querySelector(".header .others .bx-search");
    if (headerSearchIcon) {
        const searchModal = document.createElement("div");
        searchModal.id = "globalSearchModal";
        searchModal.style.cssText = `
            display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.85); z-index: 9999; justify-content: center; align-items: center;
        `;
        searchModal.innerHTML = `
            <div style="background: #fff; padding: 2rem; border-radius: 8px; width: 90%; max-width: 500px; position: relative;">
                <i class="bx bx-x" id="closeSearchModal" style="position: absolute; top: 15px; right: 15px; font-size: 24px; cursor: pointer;"></i>
                <h3 style="margin-bottom: 1rem;">Search Vehicles & Site</h3>
                <div style="display: flex; gap: 10px;">
                    <input type="text" id="globalSearchInput" placeholder="Search Mercedes, BMW, Hybrid, 2023..." style="flex: 1; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
                    <button id="globalSearchBtn" style="padding: 10px 20px; background: #ef1d26; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Search</button>
                </div>
            </div>
        `;
        document.body.appendChild(searchModal);

        headerSearchIcon.style.cursor = "pointer";
        headerSearchIcon.addEventListener("click", () => {
            searchModal.style.display = "flex";
            document.getElementById("globalSearchInput").focus();
        });

        document.getElementById("closeSearchModal").addEventListener("click", () => {
            searchModal.style.display = "none";
        });

        searchModal.addEventListener("click", (e) => {
            if (e.target === searchModal) searchModal.style.display = "none";
        });

        const executeGlobalSearch = () => {
            const query = document.getElementById("globalSearchInput").value.trim();
            if (query) {
                window.location.href = `./inventory_grid.html?search=${encodeURIComponent(query)}`;
            }
        };

        document.getElementById("globalSearchBtn").addEventListener("click", executeGlobalSearch);
        document.getElementById("globalSearchInput").addEventListener("keypress", (e) => {
            if (e.key === "Enter") executeGlobalSearch();
        });
    }

    // 3. Header Cart & Add Listing Buttons
    const cartIcon = document.querySelector(".header .others .cart");
    if (cartIcon) {
        cartIcon.style.cursor = "pointer";
        cartIcon.addEventListener("click", () => window.location.href = "./shop_cart.html");
    }

    const addBtn = document.querySelector(".header .others .addBtn");
    if (addBtn) {
        addBtn.addEventListener("click", () => window.location.href = "./addListing.html");
    }

    // 4. Home Page "Find Your Perfect Car" Search Bar
    const homeSearchBtn = document.querySelector(".search .search-btn button");
    if (homeSearchBtn) {
        homeSearchBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const selects = document.querySelectorAll(".search .find select");
            const queries = [];
            selects.forEach(sel => {
                if (sel.value) queries.push(sel.value);
            });
            window.location.href = `./inventory_grid.html?search=${encodeURIComponent(queries.join(" "))}`;
        });
    }

    // 5. Inventory Grid/List Live Search, Checkbox Filtering & Sorting
    const invSearchInput = document.querySelector(".arrivals.show .searchBox input");
    const carCards = Array.from(document.querySelectorAll(".arrivals.show .arr-col"));
    const filterCheckboxes = document.querySelectorAll(".arrivals.show .checkBox input[type='checkbox']");
    const sortSelect = document.querySelector(".arrivals.show .head select");

    function filterInventory() {
        if (!carCards.length) return;
        const searchTerm = invSearchInput ? invSearchInput.value.toLowerCase().trim() : "";
        const searchTokens = searchTerm.split(/\s+/).filter(Boolean);

        const activeFilters = [];
        filterCheckboxes.forEach(cb => {
            if (cb.checked && cb.value.toLowerCase() !== "all") {
                activeFilters.push(cb.value.toLowerCase());
            }
        });

        let visibleCount = 0;
        carCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            const matchesSearch = searchTokens.length === 0 || searchTokens.every(token => cardText.includes(token));
            const matchesFilter = activeFilters.length === 0 || activeFilters.some(f => cardText.includes(f));

            if (matchesSearch && matchesFilter) {
                card.style.display = "";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        const resultCounter = document.querySelector(".arrivals.show .head span");
        if (resultCounter) {
            resultCounter.textContent = `Showing ${visibleCount} of ${carCards.length} Results`;
        }
    }

    if (invSearchInput) {
        const urlParams = new URLSearchParams(window.location.search);
        const initialQuery = urlParams.get("search");
        if (initialQuery) {
            invSearchInput.value = initialQuery;
        }
        invSearchInput.addEventListener("input", filterInventory);
        filterInventory();
    }

    filterCheckboxes.forEach(cb => cb.addEventListener("change", filterInventory));

    if (sortSelect && carCards.length) {
        sortSelect.addEventListener("change", () => {
            const container = document.querySelector(".arrivals.show .arr-row");
            if (!container) return;
            const val = sortSelect.value;
            const sorted = [...carCards].sort((a, b) => {
                const priceA = parseFloat(a.querySelector(".price p").textContent.replace(/[^0-9.]/g, "")) || 0;
                const priceB = parseFloat(b.querySelector(".price p").textContent.replace(/[^0-9.]/g, "")) || 0;
                if (val === "low") return priceA - priceB;
                if (val === "high") return priceB - priceA;
                return 0;
            });
            sorted.forEach(card => container.appendChild(card));
        });
    }

    // 6. Blog Sidebar Search
    const blogSearchInput = document.querySelector(".blog_single .search-box input");
    if (blogSearchInput) {
        blogSearchInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter" && blogSearchInput.value.trim()) {
                window.location.href = `./blog.html?search=${encodeURIComponent(blogSearchInput.value.trim())}`;
            }
        });
    }

    // 7. Financing Calculator (calculator.html)
    const calcBtn = document.getElementById("calcSubmitBtn");
    if (calcBtn) {
        calcBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const price = parseFloat(document.getElementById("calcPrice").value) || 0;
            const rate = parseFloat(document.getElementById("calcRate").value) || 0;
            const months = parseFloat(document.getElementById("calcMonths").value) || 12;
            const downPayment = parseFloat(document.getElementById("calcDown").value) || 0;

            const principal = price - downPayment;
            const resultDiv = document.getElementById("calcResult");
            if (principal <= 0) {
                resultDiv.innerHTML = `<p style="color:#ef1d26; margin-top:1rem;">Vehicle price must be greater than down payment.</p>`;
                return;
            }

            const monthlyRate = (rate / 100) / 12;
            let monthlyPayment = monthlyRate === 0
                ? principal / months
                : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

            const totalPayment = monthlyPayment * months;
            const totalInterest = totalPayment - principal;

            resultDiv.innerHTML = `
                <div style="margin-top: 1.5rem; padding: 1.2rem; background: #f8f9fa; border-left: 4px solid #ef1d26; border-radius: 4px;">
                    <h4 style="margin-bottom: 0.5rem;">Estimated Payment Breakdown</h4>
                    <p><strong>Monthly Payment:</strong> $${monthlyPayment.toFixed(2)} / mo</p>
                    <p><strong>Total Interest:</strong> $${totalInterest.toFixed(2)}</p>
                    <p><strong>Total Loan Cost:</strong> $${totalPayment.toFixed(2)}</p>
                </div>
            `;
        });
    }

    // 8. Interactive Forms Feedback (Contact, Add Listing, Newsletter)
    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for subscribing to the RACX newsletter!");
            newsletterForm.reset();
        });
    }

    // 9. Swiper Sliders
    if (typeof Swiper !== "undefined") {
        if (document.querySelector(".myHome")) {
            new Swiper(".myHome", {
                loop: true,
                autoplay: { delay: 4000 },
                navigation: {
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                },
            });
        }
        if (document.querySelector(".myClient")) {
            new Swiper(".myClient", {
                loop: true,
                spaceBetween: 20,
                autoplay: { delay: 3500 },
                breakpoints: {
                    640: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                },
            });
        }
    }

    // 10. Animated Counters
    const valueDisplays = document.querySelectorAll(".num");
    valueDisplays.forEach((valueDisplay) => {
        let startValue = 0;
        const endValue = parseInt(valueDisplay.getAttribute("data-value"));
        if (!endValue) return;
        const counter = setInterval(() => {
            startValue += Math.ceil(endValue / 80);
            if (startValue >= endValue) {
                valueDisplay.textContent = endValue;
                clearInterval(counter);
            } else {
                valueDisplay.textContent = startValue;
            }
        }, 25);
    });
});
