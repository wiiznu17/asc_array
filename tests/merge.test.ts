import { merge } from '../src/merge.ts';

interface MergeTestCase {
  name: string;
  collection_1: number[];
  collection_2: number[];
  collection_3: number[];
  expected: number[];
  expectNotEqual?: boolean;
}

describe('merge function', () => {
  const testCases: MergeTestCase[] = [
    {
      name: 'Standard sorted arrays (asc, desc, asc)',
      collection_1: [1, 3, 5, 7],
      collection_2: [8, 6, 4, 2],
      collection_3: [0, 9, 10],
      expected: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
    {
      name: 'All arrays are empty',
      collection_1: [],
      collection_2: [],
      collection_3: [],
      expected: [],
    },
    {
      name: 'Multiple duplicate values',
      collection_1: [1, 2, 2],
      collection_2: [5, 5, 2, 1],
      collection_3: [1, 3, 5],
      expected: [1, 1, 1, 2, 2, 2, 3, 5, 5, 5],
    },
    {
      name: 'Including negative numbers',
      collection_1: [-10, -5, 0],
      collection_2: [10, 5, -2],
      collection_3: [-8, 2, 4],
      expected: [-10, -8, -5, -2, 0, 2, 4, 5, 10],
    },
    {
      name: 'Single element per array',
      collection_1: [1],
      collection_2: [2],
      collection_3: [3],
      expected: [1, 2, 3],
    },
    {
      name: 'Mixed empty and non-empty arrays',
      collection_1: [],
      collection_2: [5, 3, 1],
      collection_3: [2, 4, 6],
      expected: [1, 2, 3, 4, 5, 6],
    },
    {
      name: 'Arrays with varying lengths',
      collection_1: [1, 2, 3, 4, 5],
      collection_2: [10],
      collection_3: [],
      expected: [1, 2, 3, 4, 5, 10],
    },
    {
      name: 'All elements are identical',
      collection_1: [7, 7],
      collection_2: [7],
      collection_3: [7, 7, 7],
      expected: [7, 7, 7, 7, 7, 7],
    },
    {
      name: 'Violation: collection_2 is ASC instead of DESC',
      collection_1: [1, 2],
      collection_2: [3, 4, 5], // Should be [5, 4, 3]
      collection_3: [6, 7],
      expected: [1, 2, 3, 4, 5, 6, 7],
      expectNotEqual: true,
    },
    {
      name: 'Violation: collection_3 is DESC instead of ASC',
      collection_1: [1, 2],
      collection_2: [5, 4, 3],
      collection_3: [10, 9, 8], // Should be [8, 9, 10]
      expected: [1, 2, 3, 4, 5, 8, 9, 10],
      expectNotEqual: true,
    },
    {
      name: 'Violation: Completely unsorted random input',
      collection_1: [5, 1, 9],
      collection_2: [2, 8, 4],
      collection_3: [7, 3, 6],
      expected: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      expectNotEqual: true,
    },
    {
      name: 'Unsorted results for violated input condition',
      collection_1: [10, 9, 1], // Should be ASC
      collection_2: [5, 8, 6],  // Should be DESC
      collection_3: [2, 7, 10],
      expected: [1, 2, 5, 6, 7, 8, 9, 10, 10],
      expectNotEqual: true,
    },
  ];

  testCases.forEach(({
    name,
    collection_1,
    collection_2,
    collection_3,
    expected,
    expectNotEqual
  }) => {
    it(name, () => {
      const result = merge(collection_1, collection_2, collection_3);
      if (expectNotEqual) {
        expect(result).not.toEqual(expected);
      } else {
        expect(result).toEqual(expected);
      }
    });
  });
});
