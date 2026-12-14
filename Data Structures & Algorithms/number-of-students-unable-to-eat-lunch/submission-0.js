class Solution {
    /**
     * @param {number[]} students
     * @param {number[]} sandwiches
     * @return {number}
     */
    countStudents(students, sandwiches) {
        let n = students.length;
        
        // insert students into the queue
        let studentsQ = new Queue();
        for (let student of students) {
            studentsQ.push(student);
        }
        let result = n;
        
        // iterate over sandwiches
        for (let sandwich of sandwiches) {
            let count = 0;
            // check if the student match the top sandwich
            while (count < n && studentsQ.front() !== sandwich) {
                studentsQ.push(studentsQ.pop());
                count++;
            }
            if(studentsQ.front() === sandwich) {
                studentsQ.pop();
                result--;
            } else {
                break;
            }
        }
        return result;
    }
}
