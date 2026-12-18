"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import StudentForm from "@/components/Students/StudentForm";

import useStudents from "@/hooks/useStudents";

import "./addStudent.css";

export default function AddStudent() {
  const router = useRouter();

  const {
    students,
    addStudent,
    isLoaded,
    storageError,
  } = useStudents();

  const handleAddStudent = (student) => {
    const newStudent = addStudent(student);

    if (newStudent) {
      router.push("/students");
    } else {
      alert("Unable to save student.");
    }
  };

  if (!isLoaded) {
    return <p>Loading...</p>;
  }

  if (storageError) {
    return <p role="alert">{storageError}</p>;
  }

  return (
    <section className="add-student-page">

      <Link
        href="/students"
        className="back-to-students"
      >
        <ArrowLeft size={18} />
        Back to Students
      </Link>

      <div className="add-student-heading">
        <h1>Add Student</h1>

        <p>
          Register a new student at LearnLikeABCD.
        </p>
      </div>

      <StudentForm
        students={students}
        onSubmit={handleAddStudent}
        submitLabel="Save Student"
      />

    </section>
  );
}