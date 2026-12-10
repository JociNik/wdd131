const title = document.querySelector("#title");
const logo = document.querySelector("#logo");
const hamButton = document.querySelector("#menu");
const navigation = document.querySelector("nav");
const main = document.querySelector("main");

hamButton.addEventListener("click", () => {
    title.classList.toggle("open");
    logo.classList.toggle("open");
    navigation.classList.toggle("open");
    hamButton.classList.toggle("open");
});