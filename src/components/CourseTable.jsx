import "./CourseTable.css";

function CourseTable({ courses }) {
  return (
    <div className="table-container">
      <h2>Course List</h2>

      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Platform</th>
            <th>Category</th>
            <th>Progress</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Courses Found
              </td>
            </tr>
          ) : (
            courses.map((course, index) => (
              <tr key={index}>
                <td>{course.courseName}</td>
                <td>{course.platform}</td>
                <td>{course.category}</td>
                <td>{course.progress}%</td>
                <td>{course.status}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CourseTable;