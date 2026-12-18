import Link from "next/link";
import { Plus } from "lucide-react";

import StatCard from "@/components/Dashboard/StatCard";
import AttendanceChart from "@/components/Dashboard/AttendanceChart";
import BatchProgress from "@/components/Dashboard/BatchProgress";
import RecentStudents from "@/components/Dashboard/RecentStudents";

import {
  dashboardStats,
  attendanceData,
  batchProgressData,
} from "@/data/dashboardData";

import { studentsData } from "@/data/studentData";

import "./dashboard.css";

export default function Home() {
  const recentStudents = [...studentsData]
    .sort(
      (a, b) =>
        new Date(b.enrolledOn) - new Date(a.enrolledOn)
    )
    .slice(0, 5);

  return (
    <section className="dashboard">
      {/* Dashboard Header */}

      <div className="dashboard-header">
        <div className="dashboard-heading">
          <h1>Dashboard Overview</h1>

          <p>
            Monitor student progress and institute activities.
          </p>
        </div>

        <Link
          href="/students/add"
          className="add-student-btn"
        >
          <Plus size={18} />
          Add Student
        </Link>
      </div>

      {/* Statistics Cards */}

      <div className="dashboard-stats">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      {/* Analytics Section */}

      <div className="dashboard-analytics">
        {/* Attendance Overview */}

        <div className="dashboard-panel">
          <div className="panel-header">
            <h2>Attendance Overview</h2>
            <span>This Week</span>
          </div>

          <AttendanceChart data={attendanceData} />
        </div>

        {/* Batch Progress */}

        <div className="dashboard-panel">
          <div className="panel-header">
            <h2>Batch Progress</h2>
          </div>

          <BatchProgress data={batchProgressData} />
        </div>
      </div>

      {/* Recent Students Section */}

      <div className="dashboard-panel">
        <div className="panel-header">
          <h2>Recent Students</h2>

          <Link
            href="/students"
            className="view-all-link"
          >
            View All
          </Link>
        </div>

        <RecentStudents data={recentStudents} />
      </div>
    </section>
  );
}