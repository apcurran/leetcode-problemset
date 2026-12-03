/**
 * solution 1 -- brute force
 * time: O(n^3)
 * space: O(1)
 */
function unequalTriplets(nums: number[]): number {
    let counter = 0;

    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                if (
                    i !== j &&
                    j !== k &&
                    nums[i] !== nums[j] &&
                    nums[i] !== nums[k] &&
                    nums[j] !== nums[k]
                ) {
                    counter++;
                }
            }
        }
    }

    return counter;
}

console.log(unequalTriplets([4, 4, 2, 4, 3])); // 3
console.log(unequalTriplets([1, 1, 1, 1, 1])); // 0
