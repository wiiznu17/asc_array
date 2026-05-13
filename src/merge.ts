export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];
  let i = 0;
  let j = collection_2.length - 1;
  let k = 0;

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    const val1 = collection_1[i] ?? Infinity;
    const val2 = collection_2[j] ?? Infinity;
    const val3 = collection_3[k] ?? Infinity;

    const minVal = Math.min(val1, val2, val3);
    result.push(minVal);

    if (minVal === val1) i++;
    else if (minVal === val2) j--;
    else k++;
  }

  return result;
}
