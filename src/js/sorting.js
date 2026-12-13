function renderArr(arr, i, container) {

    const row = document.createElement("div");
    row.classList.add("array-row");

    row.innerHTML = arr.map(number => {
        return `<div class="square pass-${i + 1}">${number}</div>`;
    }).join("");

    container.appendChild(row);
}

export function bubbleSort(arr, container) {

    const array = arr;

    let n = array.length;
    let totalComparisons = 0;
    let totalSwaps = 0;
    let i;

    console.log('Initial array: ', JSON.stringify(array));
    console.log("--------------------------------------------------");

    for (i = 0; i < n - 1; i++) {

        console.log(`Pass: ${i + 1}`);

        for (let j = 0; j < n - i - 1; j++) {

            totalComparisons++;

            if (array[j] > array[j + 1]) {

                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                totalSwaps++;

                console.log(`Swapped ${array[j + 1]} & ${array[j]} -> `, JSON.stringify(array));

                renderArr(array, i, container);
            }
            else {
                console.log(`Compared ${array[j]} & ${array[j + 1]} -> ${array[j]} < ${array[j + 1]}`);
            }
        }
    }

    console.log("--------------------------------------------------");
    console.log('Final Array: ', JSON.stringify(array));
    console.log('Total Pass: ', i);
    console.log(`Total Comparisons: ${totalComparisons} | Total Swaps: ${totalSwaps}`);

    return {
        comparisons: totalComparisons,
        swaps: totalSwaps,
        passes: i
    };

}

export function selectionSort(arr, container) {

    const array = arr;

    let n = array.length;
    let totalComparisons = 0;
    let totalSwaps = 0;
    let i;

    console.log("Initial Array:", JSON.stringify(array));
    console.log("--------------------------------------------------");

    for (i = 0; i < n - 1; i++) {

        let minIdx = i;
        console.log(`\nPASS ${i + 1} (Looking for min from index ${i} to ${n - 1}):`);

        for (let j = i + 1; j < n; j++) {

            totalComparisons++;
            if (array[j] < array[minIdx]) {
                minIdx = j;
            }
        }

        console.log(`  Smallest found: ${array[minIdx]} at index ${minIdx}`);

        if (minIdx !== i) {

            [array[i], array[minIdx]] = [array[minIdx], array[i]];
            totalSwaps++;
            console.log(`  Swapped index ${i} (${array[minIdx]}) with index ${minIdx} (${array[i]})`);

            renderArr(array, i, container);

        } else {

            console.log(`  ${array[i]} is already in the right spot (No swap needed)`);
        }

        console.log(`End of Pass ${i + 1}: ${JSON.stringify(array)}`);
    }

    console.log("--------------------------------------------------");
    console.log("Final Sorted Array:", JSON.stringify(array));
    console.log('Total Pass: ', i);
    console.log(`Total Comparisons: ${totalComparisons} | Total Swaps: ${totalSwaps}`);

    return {
        comparisons: totalComparisons,
        swaps: totalSwaps,
        passes: i
    };
}