import { Users, Layers, CalendarCheck, BriefcaseBusiness } from "lucide-react";

export const dashboardStats = [
  {
    id: 1,
    title: "Total Students",
    value: 120,
    icon: Users,
    color: "blue",
    trend: "+12%",
    description: "from last month",
    trendType: "positive",
  },
  {
    id: 2,
    title: "Active Batches",
    value: 6,
    icon: Layers,
    color: "purple",
    trend: "+2",
    description: "new batches",
    trendType: "positive",
  },
  {
    id: 3,
    title: "Average Attendance",
    value: "92%",
    icon: CalendarCheck,
    color: "green",
    trend: "+3%",
    description: "from last week",
    trendType: "positive",
  },
  {
    id: 4,
    title: "Placed Students",
    value: 24,
    icon: BriefcaseBusiness,
    color: "orange",
    trend: "+5",
    description: "this month",
    trendType: "positive",
  },
];

export const attendanceData = [
  {
    day: "Mon",
    present: 92,
    absent: 8,
  },
  {
    day: "Tue",
    present: 88,
    absent: 12,
  },
  {
    day: "Wed",
    present: 96,
    absent: 4,
  },
  {
    day: "Thu",
    present: 85,
    absent: 15,
  },
  {
    day: "Fri",
    present: 94,
    absent: 6,
  },
  {
    day: "Sat",
    present: 90,
    absent: 10,
  },
];

export const batchProgressData = [
  {
    id: 1,
    course: "MERN Stack",
    batch: "MERN-01",
    progress: 78,
    color: "#2563eb",
  },
  {
    id: 2,
    course: "Python Full Stack",
    batch: "PY-01",
    progress: 65,
    color: "#7c3aed",
  },
  {
    id: 3,
    course: "Java Full Stack",
    batch: "JAVA-01",
    progress: 54,
    color: "#16a34a",
  },
  {
    id: 4,
    course: "Digital Marketing",
    batch: "DM-01",
    progress: 42,
    color: "#d97706",
  },
];
