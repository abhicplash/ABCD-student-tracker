"use client";

import Link from "next/link";
import {
  useParams,
  useRouter,
} from "next/navigation";

import { ArrowLeft, UserX } from "lucide-react";

import StudentForm from "@/components/Students/StudentForm";

import useStudents from "@/hooks/useStudents";

import { getInitials } from "@/utils/formatters";

import "./editStudent.css";

export default function EditStudent() {
  const { id } = useParams();

  const router = useRouter();

  const {
    students,
    getStudentById,
    updateStudent,
    isLoaded,
    storageError,
  } = useStudents();

  const student = getStudentById(id);

  const handleUpdateStudent = (updatedData) => {
    const success = updateStudent(id, updatedData);

    if (success) {
      router.push("/students");
    } else {
      alert("Unable to update student.");
    }
  };

  if (!isLoaded) {
    return <p>Loading student details...</p>;
  }

  if (storageError) {
    return <p role="alert">{storageError}</p>;
  }

  if (!student) {
    return (
      <div className="edit-student-not-found">

        <UserX size={48} />

        <h2>Student Not Found</h2>

        <p>
          The requested student record does not exist.
        </p>

        <Link
          href="/students"
          className="student-back-btn"
        >
          Back to Students
        </Link>

      </div>
    );
  }

  return (
    <section className="edit-student-page">

      {/* Back Navigation */}

      <Link
        href="/students"
        className="edit-back-link"
      >
        <ArrowLeft size={18} />
        Back to Students
      </Link>

      {/* Page Header */}

      <div className="edit-student-header">
        <div>
          <h1>Edit Student</h1>

          <p>
            Update student information and academic details.
          </p>
        </div>

        <span className="edit-student-id">
          {student.id}
        </span>
      </div>

      {/* Student Overview */}

      <div className="edit-student-overview">

        <div
          className={`edit-student-avatar ${
            student.color || "blue"
          }`}
        >
          {getInitials(student.name)}
        </div>

        <div className="edit-student-info">
          <h2>{student.name}</h2>

          <p>
            {student.id} · {student.course}
          </p>
        </div>

        <span
          className={`edit-student-status ${
            student.status.toLowerCase()
          }`}
        >
          {student.status}
        </span>

      </div>

      {/* Student Form */}

      <StudentForm
        key={student.id}
        initialData={student}
        students={students}
        onSubmit={handleUpdateStudent}
        submitLabel="Update Student"
      />

    </section>
  );
}