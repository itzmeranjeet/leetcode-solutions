/*
 * LeetCode: 99. Recover Binary Search Tree
 * Difficulty: Medium
 * URL: https://leetcode.com/problems/recover-binary-search-tree/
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
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function(root) {
    let prev =null
    let wrong =0 
    let w1First = null
    let w1Second = null
    let w2First = null
    let w2Second = null

    function inorder(node){
        if(node === null) return
        
        inorder(node.left)

        if(prev === null){
            prev = node
        }else{
            if(node.val < prev.val){
                if(wrong === 0){
                    w1First = prev
                    w1Second = node
                }else{
                    w2First = prev
                    w2Second = node
                }
                wrong++
            }

            prev = node
        }

        inorder(node.right)
    }
    inorder(root)

    if(wrong === 1){
        [w1First.val, w1Second.val] = [w1Second.val, w1First.val]
    }else{
        [w1First.val, w2Second.val] = [w2Second.val, w1First.val]
    }
};
