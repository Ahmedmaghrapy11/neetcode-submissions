/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        // create empty array for collecting all nodes
        const nodes = [];
        // traverse through all lists
        for (let list of lists) {
            // traverse through each list and append its elements to nodes[]
            while(list) {
                nodes.push(list.val);
                list = list.next;
            }
        }
        // sort collected nodes array
        nodes.sort((a, b) => a - b);

        // create new linked-list from sorted collected elements
        let result = new ListNode(0);
        let current = result;
        // append sorted elements to the linked-list
        for(let node of nodes) {
            current.next = new ListNode(node);
            current = current.next;
        }
        return result.next;
    }
}
