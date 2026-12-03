/*
 * LeetCode: Add Digits
 * Difficulty: Easy
 * URL: https://leetcode.com/problems/add-digits/?envType=problem-list-v2&envId=prshgx6i
 * Language: javascript
 *
 * Synced by Personal LeetHub
 */

/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function(num) {
    console.log("hi")
    const splitValue = num.toString().split("").reduce((acc, cur) => Number(acc) + Number(cur),0)

    if(splitValue < 10) return splitValue
   return addDigits(splitValue)
   
};
