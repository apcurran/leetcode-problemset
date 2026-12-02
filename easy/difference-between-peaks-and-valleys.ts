/**
 * solution 1 -- iteration
 * time: O(n)
 * space: O(1)
 */
function peakValleyDifference(nums: number[]): number {
    let total = 0;

    for (let i = 1; i < nums.length - 1; i++) {
        const currentNum = nums[i];
        const prevNum = nums[i - 1];
        const nextNum = nums[i + 1];

        if (currentNum > prevNum && currentNum > nextNum) {
            total += currentNum;
        } else if (currentNum < prevNum && currentNum < nextNum) {
            total -= currentNum;
        }
    }

    return total;
}

console.log(peakValleyDifference([1, 5, 2, 4, 1, 3, 0])); // 9
console.log(peakValleyDifference([-5, -6, -1, -2, 5, 3, 2])); // 12
console.log(peakValleyDifference([6, 5, 2, 5, 5, 3, 6])); // -5
