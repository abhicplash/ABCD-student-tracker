"use client";

import Link from "next/link";

import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Users,
} from "lucide-react";

import {
  getInitials,
  formatDate,
} from "@/utils/formatters";

import "./StudentTable.css";

export default function StudentTable({ data, onDelete }) {
  return (
    <div className="management-table-container">
      <div className="management-table-wrapper">
        <table className="management-table">

          {/* Table Header */}

          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Student</th>
              <th scope="col">Contact</th>
              <th scope="col">Course</th>
              <th scope="col">Batch</th>
              <th scope="col">Enrolled On</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}

          <tbody>
            {data.map((student, index) => (
              <tr key={student.id}>

                {/* Serial Number */}

                <td>{index + 1}</td>

                {/* Student Information */}

                <td>
                  <div className="management-student-info">
                    <div
                      className={`management-avatar ${
                        student.color || "blue"
                      }`}
                    >
                      {getInitials(student.name)}
                    </div>

                    <div className="management-student-name">
                      <h4>{student.name}</h4>
                      <p>{student.id}</p>
                    </div>
                  </div>
                </td>

                {/* Contact Information */}

                <td>
                  <div className="management-contact">
                    <span>
                      <Mail size={13} />
                      {student.email}
                    </span>

                    <span>
                      <Phone size={13} />
                      {student.phone}
                    </span>
                  </div>
                </td>

                {/* Course */}

                <td>{student.course}</td>

                {/* Batch */}

                <td>
                  <span className="management-batch">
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
                    className={`management-status ${
                      student.status.toLowerCase()
                    }`}
                  >
                    <span className="management-status-dot" />
                    {student.status}
                  </span>
                </td>

                {/* Actions */}

                <td>
                  <div className="management-actions">

                    <Link
                      href={`/students/${student.id}`}
                      className="management-action view"
                      title="View Student"
                      aria-label={`View ${student.name}`}
                    >
                      <Eye size={16} />
                    </Link>

                    <Link
                      href={`/students/${student.id}/edit`}
                      className="management-action edit"
                      title="Edit Student"
                      aria-label={`Edit ${student.name}`}
                    >
                      <Pencil size={16} />
                    </Link>

                    <button
                      type="button"
                      className="management-action delete"
                      title="Delete Student"
                      aria-label={`Delete ${student.name}`}
                      disabled={!onDelete}
                      onClick={() => onDelete?.(student)}
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </td>

              </tr>
            ))}

            {/* Empty State */}

            {data.length === 0 && (
              <tr>
                <td colSpan={8}>
                  <div className="management-empty">
                    <Users size={36} />

                    <h3>No students found</h3>

                    <p>
                      Student records will appear here.
                    </p>
                  </div>
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>

      {/* Table Footer */}

      <div className="management-table-footer">
        <p>
          Showing {data.length}{" "}
          {data.length === 1 ? "student" : "students"}
        </p>
      </div>
    </div>
  );
}