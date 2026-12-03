/*
 * LeetCode: Path Sum II
 * Difficulty: Medium
 * URL: https://leetcode.com/problems/path-sum-ii/
 * Language: javascript
 *
 * Synced by Personal LeetHub
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number[][]}
 */
var pathSum = function (root, targetSum) {
    const result = []
    const path = []

    function dfs(node, remainingSum) {
        if (node === null) {
            return
        }

        path.push(node.val)
        remainingSum -=node.val

        if(node.left === null && node.right === null){
            if(remainingSum === 0){
                result.push([...path])
            }
        }else{
            dfs(node.left, remainingSum)
            dfs(node.right, remainingSum)

        }
        path.pop()
    }

    dfs(root,targetSum)

    return result
};
