class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students, sandwiches) {
        let res = students.length;
        const count = new Int32Array(2);
        for (let student of students) {
            count[student]++;
        }
        for (let sandwich of sandwiches) {
            if(count[sandwich] > 0) {
                count[sandwich]--;
                res--;
            }
            else {
                break;
            }
        }
        return res;
    }
}
