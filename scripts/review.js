const storedCount = Number.parseInt(localStorage.getItem("reviewCount") ?? "0");
const reviewCount = storedCount + 1;

localStorage.setItem("reviewCount", String(reviewCount));

const counter = document.querySelector("#reviewssent");
counter.textContent = String(reviewCount);