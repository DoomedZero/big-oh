import { bubbleSort, selectionSort } from "./sorting.js";

const sortMethod = document.getElementById('sort-method');
const sortButton = document.getElementById('sort-button');

const arrInput = document.getElementById('array-input');

arrInput.value = "64, 34, 25, 12, 22, 11, 90, 5";

sortButton.addEventListener('click', () => {

    const arr = document.getElementById("array-input").value
        .split(",")
        .map(num => Number(num.trim()));

    if (!arr.length || arr.some(num => !Number.isFinite(num))) {
        alert("Enter a valid array!");
        return;
    }

    switch (sortMethod.value) {

        case "bubble":
            bubbleSort([...arr]);
            break;

        case "selection":
            selectionSort([...arr]);
            break;

        default:
            alert("Please select a sorting algorithm!");
    }

})