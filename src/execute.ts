import { merge } from './merge.ts';

const collection_1 = [1, 5, 9]; // ASC
const collection_2 = [8, 6, 3]; // DESC
const collection_3 = [2, 4, 7]; // ASC

console.log("Collection 1:", collection_1);
console.log("Collection 2:", collection_2);
console.log("Collection 3:", collection_3);

console.log("------------------------------");

const result = merge(collection_1, collection_2, collection_3);

console.log("Merged Result:", result);
