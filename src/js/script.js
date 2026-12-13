import { bubbleSort, selectionSort } from "./sorting.js";

const bubbleSortButton = document.getElementById('bubble-sort');
const selectionSortButton = document.getElementById('selection-sort');

const arr = [64, 34, 25, 12, 22, 11, 90, 5];

bubbleSortButton.addEventListener('click', () => {
    bubbleSort(arr);
})

selectionSortButton.addEventListener('click', () => {
    selectionSort(arr);
})