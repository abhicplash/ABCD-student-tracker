import {
  Users,
  UserCheck,
  UserX,
  GraduationCap,
} from "lucide-react";

import StatCard from "@/components/Dashboard/StatCard";

export default function StudentStats({ data }) {

  // Total Students

  const totalStudents = data.length;

  // Active Students

  const activeStudents = data.filter(
    (student) => student.status === "Active"
  ).length;

  // Inactive Students

  const inactiveStudents = data.filter(
    (student) => student.status === "Inactive"
  ).length;

  // Total Unique Courses

  const totalCourses = new Set(
    data.map((student) => student.course)
  ).size;

  // Calculate Percentages

  const activePercentage = totalStudents
    ? Math.round((activeStudents / totalStudents) * 100)
    : 0;

  const inactivePercentage = totalStudents
    ? Math.round((inactiveStudents / totalStudents) * 100)
    : 0;

  // Statistics Data

  const stats = [
    {
      id: 1,
      title: "Total Students",
      value: totalStudents,
      icon: Users,
      color: "blue",
      description: "Enrolled students",
    },
    {
      id: 2,
      title: "Active Students",
      value: activeStudents,
      icon: UserCheck,
      color: "green",
      description: `${activePercentage}% of students`,
    },
    {
      id: 3,
      title: "Inactive Students",
      value: inactiveStudents,
      icon: UserX,
      color: "red",
      description: `${inactivePercentage}% of students`,
    },
    {
      id: 4,
      title: "Total Courses",
      value: totalCourses,
      icon: GraduationCap,
      color: "purple",
      description: "Courses with students",
    },
  ];

  return (
    <div className="students-stats">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} />
      ))}
    </div>
  );
}