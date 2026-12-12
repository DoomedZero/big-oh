const arr = [64, 34, 25, 12, 22, 11, 90, 5];

function bubbleSort(arr) {

    let n = arr.length;
    let totalComparisons = 0;
    let totalSwaps = 0;
    let i;

    console.log('Starting array: ', JSON.stringify(arr));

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

    console.log('Final Array: ', JSON.stringify(arr));
    console.log('Total Pass: ', i);
    console.log('Total Comparison: ', totalComparisons);
    console.log('Total Swaps: ', totalSwaps);

}

bubbleSort(arr);