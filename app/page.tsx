"use client";

import Navbar from "@/components/Navbar";
import ClassroomList from "@/components/ClassroomList";
import AddStudentForm from "@/components/AddStudentForm";
import StudentList from "@/components/StudentList";
import { useState } from "react";

export default function Home() {
  const [showStudents, setShowStudents] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 mt-10">
        <Navbar />
        <ClassroomList />
        <AddStudentForm />

        <div className="mt-6 text-center">
          <button
            onClick={() => setShowStudents(!showStudents)}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {showStudents
              ? "Hide Student Records"
              : "Student Records"}
          </button>
        </div>

        <div className="mt-6">
          <StudentList show={showStudents} />
        </div>
      </div>
    </div>
  );
}