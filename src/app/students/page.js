"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";

import StudentStats from "@/components/Students/StudentStats";
import StudentTable from "@/components/Students/StudentTable";
import DeleteStudentModal from "@/components/Students/DeleteStudentModal";

import useStudents from "@/hooks/useStudents";

import "./students.css";

export default function Students() {
  const {
    students,
    deleteStudent,
    isLoaded,
    storageError,
  } = useStudents();

  const [selectedStudent, setSelectedStudent] =
    useState(null);

  const handleDeleteClick = (student) => {
    setSelectedStudent(student);
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
  };

  const handleConfirmDelete = (id) => {
    const success = deleteStudent(id);

    if (success) {
      setSelectedStudent(null);
    } else {
      alert("Unable to delete student.");
      setSelectedStudent(null);
    }
  };

  if (!isLoaded) {
    return <p>Loading students...</p>;
  }

  if (storageError) {
    return <p role="alert">{storageError}</p>;
  }

  return (
    <section className="students-page">

      {/* Page Header */}

      <div className="students-header">
        <div className="students-heading">
          <h1>Students</h1>

          <p>
            Manage and monitor your LearnLikeABCD students.
          </p>
        </div>

        <Link
          href="/students/add"
          className="student-add-btn"
        >
          <Plus size={18} />
          Add Student
        </Link>
      </div>

      {/* Statistics */}

      <StudentStats data={students} />

      {/* Students Panel */}

      <div className="students-panel">

        <div className="students-panel-header">
          <h2>All Students</h2>

          <p>
            View and manage all enrolled students.
          </p>
        </div>

        {/* Search and Filters */}

        <div className="students-toolbar">

          <div className="students-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search students..."
              aria-label="Search students"
            />
          </div>

          <div className="students-filters">

            <select aria-label="Filter by course">
              <option value="">All Courses</option>

              <option value="MERN Stack">
                MERN Stack
              </option>

              <option value="Python Full Stack">
                Python Full Stack
              </option>

              <option value="Java Full Stack">
                Java Full Stack
              </option>

              <option value="Digital Marketing">
                Digital Marketing
              </option>
            </select>

            <select aria-label="Filter by status">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

          </div>
        </div>

        {/* Student Table */}

        <StudentTable
          data={students}
          onDelete={handleDeleteClick}
        />

      </div>

      {/* Delete Confirmation */}

      <DeleteStudentModal
        student={selectedStudent}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
      />

    </section>
  );
}