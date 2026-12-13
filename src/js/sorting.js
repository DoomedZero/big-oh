
export function bubbleSortSteps(arr) {

    const steps = [];
    const n = arr.length;

    function addStep(comparing = [], swapped = false, sorted = [], description = "") {
        steps.push({
            array: [...arr],
            comparing,
            swapped,
            sorted,
            description
        });
    }

    addStep([], false, [], "Initial array");

    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            const a = arr[j];
            const b = arr[j + 1];
            let swapped = false;

            if (a > b) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }

            addStep(
                [j, j + 1],
                swapped,
                Array.from({ length: i }, (_, k) => n - 1 - k),
                swapped ? `Swapped ${a} and ${b}` : `Compared ${a} and ${b}. No swap needed.`
            );
        }

        addStep(
            [],
            false,
            Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
            `Pass ${i + 1} completed`
        );
    }

    addStep(
        [],
        false,
        Array.from({ length: n }, (_, i) => i),
        "Array completely sorted!"
    );

    return steps;
}


export function selectionSortSteps(arr) {

    const steps = [];
    const n = arr.length;

    function addStep(comparing = [], swapped = false, sorted = [], description = "", minimum = null) {
        steps.push({
            array: [...arr],
            comparing,
            swapped,
            sorted,
            minimum,
            description
        });
    }

    addStep([], false, [], "Initial array");

    for (let i = 0; i < n - 1; i++) {

        let minIdx = i;

        for (let j = i + 1; j < n; j++) {

            const previousMinIdx = minIdx;

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }

            addStep(
                [previousMinIdx, j],
                false,
                Array.from({ length: i }, (_, k) => k),
                `Checking ${arr[j]}`,
                minIdx
            );
        }

        if (minIdx !== i) {

            const a = arr[i];
            const b = arr[minIdx];

            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];

            addStep(
                [i, minIdx],
                true,
                Array.from({ length: i + 1 }, (_, k) => k),
                `Swapped ${a} and ${b}`
            );

        } else {

            addStep(
                [],
                false,
                Array.from({ length: i + 1 }, (_, k) => k),
                `${arr[i]} is already in the correct position`
            );
        }
    }

    addStep(
        [],
        false,
        Array.from({ length: n }, (_, i) => i),
        "Array completely sorted!"
    );

    return steps;
}
