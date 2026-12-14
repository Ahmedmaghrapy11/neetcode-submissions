class MinStack {
    constructor() {
        this.stack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin() {
        const temp = [];
        let minimum = this.stack[this.stack.length - 1];
        while(this.stack.length) {
            minimum = Math.min(minimum, this.stack[this.stack.length - 1]);
            temp.push(this.stack.pop());
        }
        while(temp.length) {
            this.stack.push(temp.pop());
        }
        return minimum;
    }
}
