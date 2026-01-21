import { route } from "./route";

type TestCase = {
    venues: number[];
    target: number;
    expected: number[] | "any" | [];
};

const tests: TestCase[] = [
    //test enunciado
    // No se puede usar el mismo índice dos veces
    {
        venues: [50],
        target: 100,
        expected: [],
    },
    //Test de mismo valor, distinto índice
    {
        venues: [40, 60, 40],
        target: 80,
        expected: "any", // [0,2]
    },
    //Test de early exit
    {
        venues: [30, 70, 40, 60],
        target: 100,
        expected: [0, 1],
    },
    // Test de orden adverso
    {
        venues: [1, 2, 3, 4, 5, 95],
        target: 100,
        expected: [4, 5],
    }
    ,
    //Test de venues grandes, target chico
    {
        venues: [1000, 2000, 3000, 10, 90],
        target: 100,
        expected: [3, 4],
    },
    //Test de target imposible aunque haya números grandes
    {
        venues: [100, 200, 300],
        target: 50,
        expected: [],
    }
    ,
    //Test de valores límite válidos
    {
        venues: [1, 999],
        target: 1000,
        expected: [0, 1],
    },
    //Test de solución existe pero aparece tarde
    {
        venues: [10, 20, 30, 40, 50, 60, 70, 30],
        target: 100,
        expected: "any",
    }
    ,
    // Caso básico
    {
        venues: [120, 80, 40, 60],
        target: 100,
        expected: [2, 3],
    },

    // Otra combinación posible
    {
        venues: [10, 20, 30, 40],
        target: 50,
        expected: "any", // puede ser [0,3] o [1,2]
    },

    // Duplicados válidos (índices distintos)
    {
        venues: [50, 50],
        target: 100,
        expected: [0, 1],
    },

    // Muchos duplicados
    {
        venues: [25, 25, 25, 25],
        target: 50,
        expected: "any",
    },

    // No hay solución
    {
        venues: [10, 20, 30],
        target: 100,
        expected: [],
    },

    // Array vacío
    {
        venues: [],
        target: 10,
        expected: [],
    },

    // Un solo elemento (no se puede usar el mismo índice)
    {
        venues: [50],
        target: 100,
        expected: [],
    },

    // Complemento aparece después
    {
        venues: [90, 10, 40, 60],
        target: 100,
        expected: "any",
    },

    // Complemento aparece antes
    {
        venues: [40, 60, 90, 10],
        target: 100,
        expected: "any",
    },

    // Valores grandes
    {
        venues: [1_000_000, 2_000_000, 3_000_000],
        target: 5_000_000,
        expected: [1, 2],
    },
];

function isValidResult(
    venues: number[],
    target: number,
    result: number[]
): boolean {
    if (result.length === 0) return true;
    if (result.length !== 2) return false;

    const [i, j] = result;
    return (
        i !== j &&
        i >= 0 &&
        j >= 0 &&
        i < venues.length &&
        j < venues.length &&
        venues[i] + venues[j] === target
    );
}

function runTests() {
    let passed = 0;

    tests.forEach((test, index) => {
        const result = route(test.venues, test.target);
        let ok = false;

        if (test.expected === "any") {
            ok = isValidResult(test.venues, test.target, result);
        } else {
            ok =
                result.length === test.expected.length &&
                result.every((v, i) => v === test.expected[i]);
        }

        if (ok) {
            passed++;
            console.log(`Test ${index + 1} OK`);
        } else {
            console.error(`Test ${index + 1} FAIL`);
            console.error("venues:", test.venues);
            console.error("target:", test.target);
            console.error("expected:", test.expected);
            console.error("got:", result);
        }
    });

    console.log(`\n${passed}/${tests.length} tests passed`);
}

runTests();
