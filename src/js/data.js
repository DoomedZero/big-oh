export const data = {
    "intro": {
        title: "Introduction to DS",
        blocks: [
            {
                type: "card",
                h2: "What is Data?",
                p: [
                    "Data is a collection of facts, It can be number, words, measurements, observations.",
                    "Data is in unorganized form."
                ]
            },
            {
                type: "card",
                h2: "What is information?",
                p: [
                    "Information is created / processed from data.",
                    "Information is organized and structured form of data in a meaningful way."
                ]
            },
            {
                type: "card",
                h2: "What is Data Structure?",
                p: [
                    "DS is a way of organizing / storing data so that it can be used efficiently and effectivily."
                ],

                sub: [
                    {
                        h3: "Advantages of DS:",
                        li: [
                            "Faster searching",
                            "Effective memory utilization",
                            "Efficint access"
                        ]
                    },
                    {
                        h3: "Application of DS:",
                        li: [
                            "OS",
                            "AI/ML",
                            "DBMS",
                            "Numerical analysis",
                            "Statistical analysis"
                        ]
                    }
                ]
            }
        ]
    },
    "type of ds": {
        title: "Types of Data Structures",
        blocks: [
            {
                type: "card",
                h2: "Based on origin",
                sub: [
                    {
                        h3: "Primitive",
                        li: [
                            "Basic data structures, that opeartes at machine level instructions (primitive level)"
                        ]
                    },
                    {
                        h3: "Non-Primitive",
                        li: [
                            "Data structures, that does not opearte at machine level instructions"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Based on traversal",
                sub: [
                    {
                        h3: "Linear",
                        li: [
                            "Data stored in linear ways, ex- Array, stack, queue"
                        ]
                    },
                    {
                        h3: "Non-Linear",
                        li: [
                            "Data stored in non linear ways, ex- Tree, Graph"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Based on data type uniformity",
                sub: [
                    {
                        h3: "Homogeneous",
                        li: [
                            "same data type across structure, ex- only numbers, only words"
                        ]
                    },
                    {
                        h3: "Non-Homogeneous",
                        li: [
                            "multiple data types across structure, ex- node with name and age"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Based on size flexibility",
                sub: [
                    {
                        h3: "Static",
                        li: [
                            "Fixed size data structures, ex- array"
                        ]
                    },
                    {
                        h3: "Dynamic",
                        li: [
                            "Dynamically increasing / decreasing size of data structures, ex - Linked List"
                        ]
                    }
                ]
            }
        ]
    }
}