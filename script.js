/* =====================================================
   CABINET ROOM
   Main JavaScript
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       NAVBAR SCROLL EFFECT
    ===================================================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    });


    /* =====================================================
       ACTIVE NAVBAR LINK
    ===================================================== */

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });


    /* =====================================================
       PRODUCT FILTER
    ===================================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const products = document.querySelectorAll(".product-item");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            /* Remove active from all buttons */
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            /* Add active to clicked button */
            this.classList.add("active");

            const filterValue = this.getAttribute("data-filter");

            products.forEach(product => {

                const category = product.getAttribute("data-category");

                if (
                    filterValue === "all" ||
                    category === filterValue
                ) {

                    product.style.display = "block";

                    setTimeout(() => {
                        product.style.opacity = "1";
                        product.style.transform = "scale(1)";
                    }, 10);

                } else {

                    product.style.opacity = "0";
                    product.style.transform = "scale(0.95)";

                    setTimeout(() => {
                        product.style.display = "none";
                    }, 300);

                }

            });

        });

    });


    /* =====================================================
       WHATSAPP PRODUCT BUTTON
    ===================================================== */

    const whatsappButtons = document.querySelectorAll(".product-whatsapp");

    whatsappButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const productCard = this.closest(".product-card");

            const productName =
                productCard.querySelector("h4").textContent.trim();

            const phoneNumber = "923441562396";

            const message =
                `Hello Cabinet Room 👋%0A%0A` +
                `I am interested in: ${productName}%0A%0A` +
                `Please share the details and price.`;

            const whatsappURL =
                `https://wa.me/${phoneNumber}?text=${message}`;

            window.open(whatsappURL, "_blank");

        });

    });


    /* =====================================================
       HERO / GENERAL WHATSAPP BUTTON
    ===================================================== */

    const whatsappLinks = document.querySelectorAll(
        'a[href*="wa.me"]'
    );

    whatsappLinks.forEach(link => {

        link.addEventListener("click", function () {

            console.log("Opening Cabinet Room WhatsApp...");

        });

    });


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
       MOBILE NAVBAR AUTO CLOSE
    ===================================================== */

    const mobileLinks = document.querySelectorAll(".navbar-nav .nav-link");

    const navbarCollapse =
        document.querySelector(".navbar-collapse");

    mobileLinks.forEach(link => {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992) {

                const bootstrapCollapse =
                    bootstrap.Collapse.getInstance(navbarCollapse);

                if (bootstrapCollapse) {
                    bootstrapCollapse.hide();
                }

            }

        });

    });


    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".product-card, .why-card, .feature-card, .about-image"
    );

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    /* =====================================================
       PRODUCT IMAGE ERROR HANDLER
    ===================================================== */

    const productImages = document.querySelectorAll("img");

    productImages.forEach(image => {

        image.addEventListener("error", function () {

            console.warn(
                "Image not found:",
                this.getAttribute("src")
            );

        });

    });


    /* =====================================================
       CONSOLE MESSAGE
    ===================================================== */

    console.log(
        "%c Cabinet Room ",
        "background:#9a6b3f;color:white;padding:8px;font-size:16px;font-weight:bold;"
    );

    console.log(
        "Premium Furniture & Cabinet Website Loaded Successfully."
    );

});
