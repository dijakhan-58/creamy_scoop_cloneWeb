// --- 1. Header & Sidebar Logic ---
const hamburger = document.getElementById("hamburger");
const dashboard = document.getElementById("dashboard");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

const toggleMenu = () => {
    if (dashboard && overlay) {
        dashboard.classList.toggle("active");
        overlay.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    }
};

if (hamburger) hamburger.addEventListener("click", toggleMenu);
if (closeBtn) closeBtn.addEventListener("click", toggleMenu);
if (overlay) overlay.addEventListener("click", toggleMenu);

// --- 2. Word Animation (The part that was crashing) ---
const heading = document.querySelector(".animate-words");
if (heading) { // Only run if the element actually exists!
    const words = heading.innerText.split(" ");
    heading.innerHTML = "";
    words.forEach((word, index) => {
        const span = document.createElement("span");
        span.textContent = word + " ";
        span.style.animationDelay = `${index * 0.15}s`;
        heading.appendChild(span);
    });
}

// --- 3. Hero Section Slider (NEW) ---
const section1 = document.querySelector('.hero');
const section2 = document.querySelector('.hero1');
const navButtons = document.querySelectorAll('.prev, .next');

navButtons.forEach(button => {
    button.style.cursor = "pointer"; // Makes the span feel like a button
    button.addEventListener('click', () => {
        if (getComputedStyle(section1).display !== 'none') {
            section1.style.display = 'none';
            section2.style.display = 'block';
        } else {
            section1.style.display = 'block';
            section2.style.display = 'none';
        }
        // Refresh AOS animations for the new section
        if (typeof AOS !== 'undefined') { AOS.refresh(); }
    });
});

// --- 4. Special Ice Cream Flavor List ---
const listItems = document.querySelectorAll("#flavorList li");
const displayImg = document.getElementById("displayImg");

listItems.forEach((item) => {
    item.addEventListener("click", () => {
        listItems.forEach((li) => li.classList.remove("active"));
        item.classList.add("active");

        if (displayImg) {
            displayImg.style.opacity = "0";
            setTimeout(() => {
                displayImg.src = item.getAttribute("data-img");
                displayImg.style.opacity = "1";
            }, 300);
        }
    });
});