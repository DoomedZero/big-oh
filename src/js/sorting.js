export function bubbleSortSteps(arr) {

    let steps = [];
    let n = arr.length;

    steps.push({
        array: [...arr],
        comparing: [],
        swapped: false,
        sorted: [],
        description: "Initial array"
    });

    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            let a = arr[j];
            let b = arr[j + 1];
            let swapped = false;

            if (a > b) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }

            steps.push({
                array: [...arr],
                comparing: [j, j + 1],
                swapped: swapped,
                sorted: Array.from(
                    { length: i },
                    (_, k) => n - 1 - k
                ),
                description: swapped
                    ? `Swapped ${a} and ${b}`
                    : `Compared ${a} and ${b}. No swap needed.`
            });
        }

        steps.push({
            array: [...arr],
            comparing: [],
            swapped: false,
            sorted: Array.from(
                { length: i + 1 },
                (_, k) => n - 1 - k
            ),
            description: `Pass ${i + 1} completed`
        });
    }

    steps.push({
        array: [...arr],
        comparing: [],
        swapped: false,
        sorted: Array.from({ length: n }, (_, i) => i),
        description: "Array completely sorted!"
    });

    return steps;
}


export function selectionSortSteps(arr) {

    const steps = [];
    const n = arr.length;

    let comparisons = 0;
    let swaps = 0;

    steps.push({
        array: [...arr],
        comparing: [],
        swapped: false,
        sorted: [],
        minimum: null,
        description: "Initial array"
    });

    for (let i = 0; i < n - 1; i++) {

        let minIdx = i;

        for (let j = i + 1; j < n; j++) {

            const previousMinIdx = minIdx;

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }

            steps.push({
                array: [...arr],
                comparing: [previousMinIdx, j],
                swapped: false,
                sorted: Array.from({ length: i }, (_, k) => k),
                minimum: minIdx,
                description: `Checking ${arr[j]}`
            });
        }

        if (minIdx !== i) {

            const a = arr[i];
            const b = arr[minIdx];

            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            swaps++;

            steps.push({
                array: [...arr],
                comparing: [i, minIdx],
                swapped: true,
                sorted: Array.from({ length: i + 1 }, (_, k) => k),
                minimum: null,
                description: `Swapped ${a} and ${b}`
            });

        } else {

            steps.push({
                array: [...arr],
                comparing: [],
                swapped: false,
                sorted: Array.from({ length: i + 1 }, (_, k) => k),
                minimum: null,
                description: `${arr[i]} is already in the correct position`
            });
        }
    }

    steps.push({
        array: [...arr],
        comparing: [],
        swapped: false,
        sorted: Array.from({ length: n }, (_, i) => i),
        minimum: null,
        description: "Array completely sorted!"
    });

    return steps;
}