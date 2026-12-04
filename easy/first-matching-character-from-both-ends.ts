/**
 * solution 1
 * time: O(n)
 * space: O(1)
 */
function firstMatchingIndex(s: string): number {
    for (let i = 0; i < s.length; i++) {
        const currentValue = s[i];
        const otherValue = s[s.length - i - 1];

        if (currentValue === otherValue) {
            return i;
        }
    }

    return -1;
}

console.log(firstMatchingIndex("abcacbd")); // 1
console.log(firstMatchingIndex("abcdab")); // -1
