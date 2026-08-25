// ========================================
// SMART FARMING GUIDE JAVASCRIPT
// ========================================


// ========================================
// DARK MODE
// ========================================

const darkModeBtn = document.getElementById("darkModeBtn");


// Check saved mode

if (localStorage.getItem("darkMode") === "enabled") {

    document.body.classList.add("dark-mode");

    if (darkModeBtn) {
        darkModeBtn.innerHTML = "☀️ Light";
    }

}


// Dark mode button

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");


        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("darkMode", "enabled");

            darkModeBtn.innerHTML = "☀️ Light";

        } else {

            localStorage.setItem("darkMode", "disabled");

            darkModeBtn.innerHTML = "🌙 Dark";

        }

    });

}




// ========================================
// FARMING TIPS POPUP
// ========================================

window.addEventListener("load", function() {

    const farmingModalElement =
        document.getElementById("farmingTipsModal");


    if (farmingModalElement) {

        const farmingModal =
            new bootstrap.Modal(farmingModalElement);


        setTimeout(function() {

            farmingModal.show();

        }, 1500);

    }

});



// ========================================
// CONSOLE MESSAGE
// ========================================

console.log(
    "🌱 Smart Farming Guide Loaded Successfully!"
);
// ========================================
// SMART FARMING GUIDE - JAVASCRIPT
// ========================================






// ========================================
// FARMING TIPS
// ========================================

const farmingTips = [

    "🌱 Use healthy and quality seeds for better crop growth.",

    "💧 Avoid unnecessary irrigation and monitor soil moisture.",

    "🌾 Crop rotation can help maintain soil health.",

    "🧑‍🌾 Keep your farm clean and monitor crops regularly.",

    "🌦️ Check weather conditions before important farm activities.",

    "🌿 Use fertilizers according to crop and soil requirements.",

    "🔬 Soil testing can help in better nutrient management.",

    "🚜 Use suitable farming techniques according to your crop."

];



// ========================================
// RANDOM FARMING TIP
// ========================================

function showFarmingTip() {

    const tipElement =
        document.getElementById("farmingTip");

    if (!tipElement) {
        return;
    }


    const randomIndex =
        Math.floor(Math.random() * farmingTips.length);


    tipElement.innerHTML =
        farmingTips[randomIndex];

}



// ========================================
// FARMING TIP POPUP
// ========================================

const farmingTipModal =
    document.getElementById("farmingTipModal");


if (farmingTipModal) {

    farmingTipModal.addEventListener(
        "show.bs.modal",
        function () {

            showFarmingTip();

        }
    );

}



// ========================================
// AUTO SHOW TIP POPUP
// ========================================

setTimeout(function () {

    const popup =
        document.getElementById("farmingTipModal");


    if (popup) {

        const modal =
            new bootstrap.Modal(popup);

        showFarmingTip();

        modal.show();

    }

}, 3000);



// ========================================
// ANIMATED STATISTICS
// ========================================

const counters =
    document.querySelectorAll(".counter");


const startCounter = (counter) => {

    const target =
        parseInt(counter.getAttribute("data-target"));


    let current = 0;


    const increment =
        Math.ceil(target / 100);


    const updateCounter = () => {

        current += increment;


        if (current < target) {

            counter.innerText = current;

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = target;

        }

    };


    updateCounter();

};



// ========================================
// START COUNTER WHEN VISIBLE
// ========================================

if (counters.length > 0) {

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        startCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );


    counters.forEach(function (counter) {

        observer.observe(counter);

    });

}



// ========================================
// CURRENT YEAR
// ========================================

const yearElement =
    document.getElementById("currentYear");


if (yearElement) {

    yearElement.innerText =
        new Date().getFullYear();

}



// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]')
    .forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );


            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });



// ========================================
// BACK TO TOP BUTTON
// ========================================

const backToTop =
    document.getElementById("backToTop");


if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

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

}





console.log(
    "🌱 Smart Farming Guide loaded successfully!"
);