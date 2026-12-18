"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import useStudents from "@/hooks/useStudents";

import { formatDate } from "@/utils/formatters";

export default function StudentProfile() {
  const { id } = useParams();

  const {
    getStudentById,
    isLoaded,
    storageError,
  } = useStudents();

  const student = getStudentById(id);

  if (!isLoaded) {
    return <p>Loading student details...</p>;
  }

  if (storageError) {
    return <p role="alert">{storageError}</p>;
  }

  if (!student) {
    return (
      <section>
        <h2>Student Not Found</h2>

        <Link href="/students">
          Back to Students
        </Link>
      </section>
    );
  }

  return (
    <section>

      <Link
        href="/students"
        style={{ color: "var(--accent)" }}
      >
        Back to Students
      </Link>

      <h1 style={{ marginTop: "20px" }}>
        {student.name}
      </h1>

      <p>Student ID: {student.id}</p>

      <p>Email: {student.email}</p>

      <p>Phone: {student.phone}</p>

      <p>Course: {student.course}</p>

      <p>Batch: {student.batch}</p>

      <p>
        Enrolled On: {formatDate(student.enrolledOn)}
      </p>

      <p>Status: {student.status}</p>

    </section>
  );
}