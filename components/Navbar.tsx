"use client";

import { useEffect, useState } from "react";
import { useClassroomStore } from "@/store/classroomStore";

export default function Navbar() {
  const total = useClassroomStore((s) =>
    s.getTotalStudents()
  );

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-blue-900 text-white p-4 rounded">
      <h1 className="text-xl font-bold">
        Classroom Management System
      </h1>
      <p>Total Students: {total}</p>
    </div>
  );
}