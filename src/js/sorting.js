const arr = [64, 34, 25, 12, 22, 11, 90, 5];

function bubbleSort(arr) {

    let n = arr.length;
    let totalComparisons = 0;
    let totalSwaps = 0;
    let i;

    console.log('Initial array: ', JSON.stringify(arr));
    console.log("--------------------------------------------------");

    for (i = 0; i < n - 1; i++) {

        console.log(`Pass: ${i + 1}`);

        for (let j = 0; j < n - i - 1; j++) {

            totalComparisons++;

            if (arr[j] > arr[j + 1]) {

                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                totalSwaps++;

                console.log(`Swapped ${arr[j + 1]} & ${arr[j]} -> `, JSON.stringify(arr));
            }
            else {
                console.log(`Compared ${arr[j]} & ${arr[j + 1]} -> ${arr[j]} < ${arr[j + 1]}`);
            }
        }
    }

    console.log("--------------------------------------------------");
    console.log('Final Array: ', JSON.stringify(arr));
    console.log('Total Pass: ', i);
    console.log(`Total Comparisons: ${totalComparisons} | Total Swaps: ${totalSwaps}`);

}

function selectionSort(arr) {
    let n = arr.length;
    let totalComparisons = 0;
    let totalSwaps = 0;
    let i;

    console.log("Initial Array:", JSON.stringify(arr));
    console.log("--------------------------------------------------");

    for (i = 0; i < n - 1; i++) {

        let minIdx = i;
        console.log(`\nPASS ${i + 1} (Looking for min from index ${i} to ${n - 1}):`);

        for (let j = i + 1; j < n; j++) {

            totalComparisons++;
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        console.log(`  Smallest found: ${arr[minIdx]} at index ${minIdx}`);

        if (minIdx !== i) {

            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            totalSwaps++;
            console.log(`  Swapped index ${i} (${arr[minIdx]}) with index ${minIdx} (${arr[i]})`);
        } else {

            console.log(`  ${arr[i]} is already in the right spot (No swap needed)`);
        }

        console.log(`End of Pass ${i + 1}: ${JSON.stringify(arr)}`);
    }

    console.log("--------------------------------------------------");
    console.log("Final Sorted Array:", JSON.stringify(arr));
    console.log('Total Pass: ', i);
    console.log(`Total Comparisons: ${totalComparisons} | Total Swaps: ${totalSwaps}`);
}

// bubbleSort(arr);

selectionSort(arr);
