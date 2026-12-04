const products = [
    {
        id: "fc-1888",
        name: "flux capacitor",
        averagerating: 4.5
    },
    {
        id: "fc-2050",
        name: "power laces",
        averagerating: 4.7
    },
    {
        id: "fs-1987",
        name: "time circuits",
        averagerating: 3.5
    },
    {
        id: "ac-2000",
        name: "low voltage reactor",
        averagerating: 3.9
    },
    {
        id: "jj-1969",
        name: "warp equalizer",
        averagerating: 5.0
    }
];

const select = document.querySelector("#productName");

products.forEach((product) => {
    const productOption = document.createElement("option");
    productOption.value = product.id;
    productOption.textContent = product.name;

    select.append(productOption);
});

const form = document.querySelector(".wf1");

form.addEventListener("submit", () => {
    const key = "reviewsCompleted";
    const count = Number(localStorage.getItem(key)) || 0;

    localStorage.setItem(key, String(count + 1));
})