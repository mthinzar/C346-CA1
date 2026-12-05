const datasource = [
    {
        title: 'Year 1 Sem 1',
        id: 0,
        data: [
            {key: 'C110', grade: 'A', credits: 4},
            {key: 'C112', grade: 'B', credits: 2},
            {key: 'C227', grade: 'B+', credits: 4},
            {key: 'E123', grade: 'B+', credits: 2},
        ],
    },
    {
        title: 'Year 1 Sem 2',
        id: 1,
        data: [
            {key: 'C206', grade: 'A', credits: 4},
            {key: 'C207', grade: 'A', credits: 4},
            {key: 'C210', grade: 'A', credits: 4},
            {key: 'C235', grade: 'A', credits: 4},
        ],
    },
    {
        title: 'Year 2 Sem 1',
        id: 2,
        data: [
            {key: 'C237', grade: 'B+', credits: 4},
            {key: 'C240', grade: 'A', credits: 4},
            {key: 'C245', grade: 'A', credits: 4},
        ],
    },
    {
        title: 'Year 2 Sem 2',
        id: 3,
        data: [],
    },
];

const gradePoints = {
    'A': 4.0,
    'B+': 3.5,
    'B': 3.0,
    'C+': 2.5,
    'C': 2.0,
    'D+': 1.5,
    'D': 1.0,
    'F': 0.0,
};

const creditOptions = [1, 2, 3, 4, 5, 6];

export {datasource, gradePoints, creditOptions};
