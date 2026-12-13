import { bubbleSort, selectionSort } from "./sorting.js";

const sortMethod1 = document.getElementById('sort-method-1');
const sortMethod2 = document.getElementById('sort-method-2');

const sortButton = document.getElementById('sort-button');

const arrInput = document.getElementById('array-input');

arrInput.value = "64, 34, 25, 12, 22, 11, 90, 5";

const container1 = document.getElementById('container-1');
const title1 = document.getElementById('title-1');
const statsContainer1 = document.getElementById('stats-1')

const container2 = document.getElementById('container-2');
const title2 = document.getElementById('title-2');
const statsContainer2 = document.getElementById('stats-2');

let stats1;
let stats2;

sortButton.addEventListener('click', () => {

    container1.innerHTML = "";
    container2.innerHTML = "";

    const arr = document.getElementById("array-input").value
        .split(",")
        .map(num => Number(num.trim()));

    if (!arr.length || arr.some(num => !Number.isFinite(num))) {
        alert("Enter a valid array!");
        return;
    }

    switch (sortMethod1.value) {

        case "bubble":
            stats1 = bubbleSort([...arr], container1);
            title1.textContent = "Bubble Sort";
            break;

        case "selection":
            stats1 = selectionSort([...arr], container1);
            title1.textContent = "Selection Sort";
            break;
    }

    switch (sortMethod2.value) {

        case "bubble":
            stats2 = bubbleSort([...arr], container2);
            title2.textContent = "Bubble Sort"
            break;

        case "selection":
            stats2 = selectionSort([...arr], container2);
            title2.textContent = "Selection Sort";
            break;
    }

    renderStats(stats1, statsContainer1);
    renderStats(stats2, statsContainer2);

})

function renderStats(stats, container) {

    container.innerHTML = `
        <p>Comparisons: ${stats.comparisons}</p>
        <p>Swaps: ${stats.swaps}</p>
        <p>Passes: ${stats.passes}</p>
    `;
}