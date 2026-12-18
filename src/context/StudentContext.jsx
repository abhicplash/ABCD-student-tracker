"use client";

import {
  createContext,
  useState,
  useEffect,
} from "react";

import { studentsData } from "@/data/studentData";
import { generateStudentId } from "@/utils/studentHelpers";

export const StudentContext = createContext(null);

const STORAGE_KEY = "learnlikeabcd_students";

export default function StudentProvider({ children }) {
  const [students, setStudents] = useState(studentsData);

  const [isLoaded, setIsLoaded] = useState(false);

  const [storageError, setStorageError] = useState("");

  // Load students from local storage

  useEffect(() => {
    try {
      const storedStudents =
        localStorage.getItem(STORAGE_KEY);

      if (storedStudents !== null) {
        const parsedStudents = JSON.parse(storedStudents);

        if (!Array.isArray(parsedStudents)) {
          throw new Error("Invalid student data");
        }

        setStudents(parsedStudents);
      } else {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(studentsData)
        );
      }
    } catch (error) {
      console.error("Failed to load students:", error);

      setStorageError("Unable to load saved student records.");
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save updated records

  const saveStudents = (updatedStudents) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedStudents)
      );

      setStudents(updatedStudents);
      setStorageError("");

      return true;
    } catch (error) {
      console.error("Failed to save students:", error);

      setStorageError("Unable to save student records.");

      return false;
    }
  };

  // CREATE

  const addStudent = (student) => {
    if (!isLoaded || storageError) return null;

    const newStudent = {
      ...student,
      id: generateStudentId(students),
    };

    const updatedStudents = [
      ...students,
      newStudent,
    ];

    return saveStudents(updatedStudents)
      ? newStudent
      : null;
  };

  // READ

  const getStudentById = (id) => {
    return students.find(
      (student) => student.id === id
    );
  };

  // UPDATE

  const updateStudent = (id, updatedData) => {
    if (!isLoaded || storageError) return false;

    if (!getStudentById(id)) return false;

    const updatedStudents = students.map((student) =>
      student.id === id
        ? {
            ...student,
            ...updatedData,
            id: student.id,
          }
        : student
    );

    return saveStudents(updatedStudents);
  };

  // DELETE

  const deleteStudent = (id) => {
    if (!isLoaded || storageError) return false;

    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    return saveStudents(updatedStudents);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        isLoaded,
        storageError,
        addStudent,
        getStudentById,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}