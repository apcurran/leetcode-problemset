/**
 * solution 1 -- brute force TLE
 * time: O(m * n)
 * time: O(1)
 */
function arrayChange(nums: number[], operations: number[][]): number[] {
    for (let [searchNum, replacementNum] of operations) {
        const replacementIndex = nums.indexOf(searchNum);
        nums[replacementIndex] = replacementNum;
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
