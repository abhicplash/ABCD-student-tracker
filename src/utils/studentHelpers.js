export function generateStudentId(students = []) {
  const maxId = students.reduce((max, student) => {
    const match = /^STU(\d+)$/.exec(student.id);

    if (!match) {
      return max;
    }

    const numericId = Number(match[1]);

    return Math.max(max, numericId);
  }, 0);

  const nextId = maxId + 1;

  return `STU${String(nextId).padStart(3, "0")}`;
}