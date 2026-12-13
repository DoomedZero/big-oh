import { bubbleSort, selectionSort } from "./sorting.js";

const sortMethod1 = document.getElementById('sort-method-1');
const sortMethod2 = document.getElementById('sort-method-2');

const sortButton = document.getElementById('sort-button');

const arrInput = document.getElementById('array-input');

arrInput.value = "64, 34, 25, 12, 22, 11, 90, 5";

const container1 = document.getElementById('container-1');
const title1 = document.getElementById('title-1');

const container2 = document.getElementById('container-2');
const title2 = document.getElementById('title-2');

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
            bubbleSort([...arr], container1);
            title1.textContent = "Bubble Sort";
            break;

        case "selection":
            selectionSort([...arr], container1);
            title1.textContent = "Selection Sort";
            break;
    }

    switch (sortMethod2.value) {

        case "bubble":
            bubbleSort([...arr], container2);
            title2.textContent = "Bubble Sort"
            break;

        case "selection":
            selectionSort([...arr], container2);
            title2.textContent = "Selection Sort";
            break;
    }

})