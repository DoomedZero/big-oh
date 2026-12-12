export const data = {
    "intro": {
        title: "Introduction to DS",
        blocks: [
            {
                type: "card",
                h2: "What is Data?",
                p: [
                    "Data is a collection of facts, It can be numbers, words, measurements or observations.",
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
                    "DS is a way of organizing / storing data so that it can be used efficiently and effectively."
                ],

                sub: [
                    {
                        h3: "Advantages of DS:",
                        li: [
                            "Faster searching",
                            "Effective memory utilization",
                            "Efficient access"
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
                            "Basic data structures, that operates at machine level instructions (primitive level)"
                        ]
                    },
                    {
                        h3: "Non-Primitive",
                        li: [
                            "Data structures, that does not operate at machine level instructions"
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
                    "These data structure are operated at machine level",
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
            },
            {
                type: "card",
                h2: "Operations on Primitive Data Structure",
                sub: [
                    {
                        li: [
                            "C - Create",
                            "R - Read (Select)",
                            "U - Update (Edit)",
                            "D - Delete"
                        ]
                    }
                ]
            }
        ]
    },
    "non primitive ds": {
        title: "Non-primitive Data Structure",
        blocks: [
            {
                type: "card",
                h2: "Non-Primitive Data Structures",
                p: [
                    "These data structures are derived from primitive data structures",
                    "More complex type of data structures",
                    "These data structure are not operated at machine level",
                ],
            },
            {
                type: "card",
                h2: "Array",
                sub: [
                    {
                        li: [
                            "Linear",
                            "Homogeneous"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Stack",
                sub: [
                    {
                        li: [
                            "Linear",
                            "LIFO (Last In First Out)",
                            "TOP pointer",
                            "PUSH and POP operations"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Queue",
                sub: [
                    {
                        li: [
                            "Linear",
                            "FIFO (First In First Out)",
                            "FRONT and REAR pointers"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Tree",
                sub: [
                    {
                        li: [
                            "Non-Linear",
                            "Root to child connection",
                            "Hierarchial data structure"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Graph",
                sub: [
                    {
                        li: [
                            "Non-Linear",
                            "Function of nodes and edges",
                            "Point to point relationship"
                        ]
                    }
                ]
            },
            {
                type: "card",
                h2: "Operations on Non-Primitive Data Structure",
                sub: [
                    {
                        li: [
                            "C - Create",
                            "R - Read (Select)",
                            "U - Update (Edit)",
                            "D - Delete",
                            "T- Traverse",
                            "S- Search",
                            "S- Sort",
                            "S- Split",
                        ]
                    }
                ]
            }
        ]
    },
    "intro to algo": {
        title: "Introduction to Algorithm",
        blocks: [
            {
                type: "card",
                h2: "What is an algorithm?",
                p: [
                    "An algorithm is a set of finite steps to solve a problem.",
                    "The steps in algorithm are written in common language which non-professionals can understand.",
                    "An algorithm can be implemented in various programming languages."
                ]
            },
            {
                type: "card",
                h2: "Characteristics of an algorithm",
                sub: [
                    {
                        li: [
                            "Input: An algorithm must have either zero or more finite number of inputs.",
                            "Output: At least on output must be generated by every algorithm.",
                            "Definiteness: every step in algorithm must be clear and unambiguous.",
                            "Finiteness: An algorithm must be completed with finite number of steps.",
                            "Effectiveness: Every step must have a meaning.",
                            "Feasibility: Algorithm must be possible to implement."
                        ]
                    }
                ]
            }
        ]
    }
}