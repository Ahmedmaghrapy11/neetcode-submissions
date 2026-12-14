class ListNode {
    constructor(val = 0) {
        this.val = val;
        this.next = null;
    }
}

class LinkedList {

    constructor() {
        this.head = new ListNode(-1);
        this.tail = this.head;
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        let i = 0;
        let current = this.head.next;
        while(current) {
            if(i == index) {
                return current.val;
            }
            current = current.next;
            i++;
        }
        return -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertHead(val) {
        const newNode = new ListNode(val);
        newNode.next = this.head.next;
        this.head.next = newNode;
        if(this.tail === this.head) this.tail = newNode;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    insertTail(val) {
        const newNode = new ListNode(val);
        this.tail.next = newNode;
        this.tail = newNode;
    }

    /**
     * @param {number} index
     * @return {boolean}
     */
    remove(index) {
        let i = 0;
        let current = this.head;
        // find node before the target
        while(current.next && i < index) {
            current = current.next;
            i++;
        }
        // remove if found
        if(current.next) {
            if(current.next === this.tail) {
                this.tail = current;
            }
            current.next = current.next.next;
            return true;
        }
        return false;
    }

    /**
     * @return {number[]}
     */
    getValues() {
        let current = this.head.next;
        const values = [];
        while(current) {
            values.push(current.val);
            current = current.next;
        }
        return values;
    }
}
