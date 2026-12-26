class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @param {number} maxCost
     * @return {number}
     */
    equalSubstring(s, t, maxCost) {
        let cost = 0
        let left = 0
        let cumCost = 0
        for(let i = 0; i < s.length; i++) {
        cost += Math.abs(s.charCodeAt(i) - t.charCodeAt(i))

        while(cost > maxCost){
            cost -= Math.abs(s.charCodeAt(left) - t.charCodeAt(left))
            left++
        }

        cumCost = Math.max(cumCost, i - left + 1)
        }
        return cumCost
    }
}
