/**
 * solution 1 -- hash map
 * time: O(n * log n) -- sorting
 * space: O(n)
 *
 * @param {number[]} arr
 * @return {number[]}
 */
function arrayRankTransform(arr) {
    const sortedArr = arr.toSorted((a, b) => a - b);
    let hashMap = new Map();

    for (let num of sortedArr) {
        if (hashMap.has(num)) {
            continue;
        }

        // CURRENT map size + 1 (this changes on later iterations)
        hashMap.set(num, hashMap.size + 1);
    }

    return arr.map(function transformToRank(num) {
        const rank = hashMap.get(num);

        return rank;
    });
}

console.log(arrayRankTransform([40, 10, 20, 30])); // [4, 1, 2, 3]
console.log(arrayRankTransform([100, 100, 100])); // [1, 1, 1]
console.log(arrayRankTransform([37, 12, 28, 9, 100, 56, 80, 5, 12])); // [5, 3, 4, 2, 8, 6, 7, 1, 3]
