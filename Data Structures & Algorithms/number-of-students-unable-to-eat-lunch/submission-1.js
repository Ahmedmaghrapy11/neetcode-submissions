class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students, sandwiches) {
        let n = students.length;
        let idx = 0;
        let result = n;

        for (let sandwich of sandwiches) {
            let count = 0;
            while (count < n && students[idx] !== sandwich) {
                idx++;
                idx = idx % n;
                count++;
            }
            if (students[idx] === sandwich) {
                students[idx] = -1;
                result--;
            }
            else {
                break;
            }
        }

        return result;
    }
}
