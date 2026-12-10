// /**
//  * solution 1 -- brute force TLE
//  * time: O(m * n)
//  * time: O(1)
//  */
// function arrayChange(nums: number[], operations: number[][]): number[] {
//     for (let [searchNum, replacementNum] of operations) {
//         const replacementIndex = nums.indexOf(searchNum);
//         nums[replacementIndex] = replacementNum;
//     }

//     return nums;
// }

/**
 * solution 2 -- hash table
 * time: O(m + n)
 * time: O(m)
 */
function arrayChange(nums: number[], operations: number[][]): number[] {
    let positions = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        positions.set(nums[i], i);
    }

    for (let [searchNum, replacementNum] of operations) {
        const index = positions.get(searchNum)!;
        nums[index] = replacementNum;
        positions.delete(searchNum);
        positions.set(replacementNum, index);
    }

    return nums;
}

console.log(
    arrayChange(
        [1, 2, 4, 6],
        [
            [1, 3],
            [4, 7],
            [6, 1],
        ],
    ),
); // [3, 2, 7, 1]

console.log(
    arrayChange(
        [1, 2],
        [
            [1, 3],
            [2, 1],
            [3, 2],
        ],
    ),
); // [2, 1]
