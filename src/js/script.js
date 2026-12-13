import { bubbleSort, selectionSort } from "./sorting.js";

const bubbleSortButton = document.getElementById('bubble-sort');
const selectionSortButton = document.getElementById('selection-sort');

const arrInput = document.getElementById('array-input');

arrInput.value = "64, 34, 25, 12, 22, 11, 90, 5";

let arr = [64, 34, 25, 12, 22, 11, 90, 5];

arrInput.addEventListener('change', () => {
    arr = arrInput.value
        .split(",")
        .map(num => Number(num.trim()));
    console.log(arr)
})

bubbleSortButton.addEventListener('click', () => {
    bubbleSort(arr);
})

selectionSortButton.addEventListener('click', () => {
    selectionSort(arr);
})