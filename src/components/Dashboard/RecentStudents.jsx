import Link from "next/link";
import { Eye } from "lucide-react";

import {
  getInitials,
  formatDate,
} from "@/utils/formatters";

import "./RecentStudents.css";

export default function RecentStudents({ data }) {
  return (
    <div className="recent-students">

      <div className="student-table-wrapper">

        <table className="student-table">

          {/* Table Header */}

          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Course</th>
              <th scope="col">Batch</th>
              <th scope="col">Enrolled On</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>

          {/* Table Body */}

          <tbody>
            {data.map((student) => (
              <tr key={student.id}>

                {/* Student Information */}

                <td>
                  <div className="student-info">

                    <div
                      className={`student-avatar ${student.color}`}
                    >
                      {getInitials(student.name)}
                    </div>

                    <div className="student-details">
                      <h4>{student.name}</h4>
                      <p>{student.id}</p>
                    </div>

                  </div>
                </td>

                {/* Course */}

                <td>{student.course}</td>

                {/* Batch */}

                <td>
                  <span className="student-batch">
                    {student.batch}
                  </span>
                </td>

                {/* Enrollment Date */}

                <td>
                  {formatDate(student.enrolledOn)}
                </td>

                {/* Status */}

                <td>
                  <span
                    className={`student-status ${student.status.toLowerCase()}`}
                  >
                    <span className="status-dot" />
                    {student.status}
                  </span>
                </td>

                {/* Action */}

                <td>
                  <Link
                    href={`/students/${student.id}`}
                    className="student-view-btn"
                    title="View Student"
                    aria-label={`View ${student.name}`}
                  >
                    <Eye size={18} />
                  </Link>
                </td>

              </tr>
            ))}

            {/* Empty State */}

            {data.length === 0 && (
              <tr>
                <td colSpan={6} className="empty-students">
                  No students found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Table Footer */}

      <div className="student-table-footer">
        <p>
          Showing {data.length} recent students
        </p>
      </div>

    </div>
  );
}