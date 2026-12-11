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
    },
    "primitive ds": {
        title: "Primitive Data Structures",
        blocks: [
            {
                type: "card",
                h2: "Primitive Data Structures",
                p: [
                    "Basic data structures where data is structured at most primitive level",
                    "Building blocks for DS aka- Primary data types",
                    "These data structure are opearted at machine level",
                    "The memory representation of these data structure may vary machine to machine"
                ],
            },
            {
                type: "card",
                h2: "Integer",
                sub: [
                    {
                        li: [
                            "Whole numberical values, ex- 1,-2,3...",
                            "No deciamal point",
                            "Can be positive or negative",
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Flaot (Real)",
                sub: [
                    {
                        li: [
                            "Numberical values, ex- 1.5,-2.77,3...",
                            "Deciamal point (Floating point)",
                            "Can be positive or negative",
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Character",
                sub: [
                    {
                        li: [
                            "Alphabetical values, ex- A,b,&...",
                            "Single alphabet only ",
                            "Can be uppercase or lowercase",
                            "Special characters, ex- $, &, *"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Pointer",
                sub: [
                    {
                        li: [
                            "Stores memory address of another variable",
                            "Used for faster insertion and deletion operation"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Boolean",
                sub: [
                    {
                        li: [
                            "Logical values such as true or false",
                            "Used for logical opearion such as- AND, OR, NOT..."
                        ]
                    }
                ]
            }
        ]
    }
}