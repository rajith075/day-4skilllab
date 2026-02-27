"use client";

import { useState } from "react";
import { useClassroomStore } from "@/store/classroomStore";

export default function AddStudentForm() {
  const [name, setName] = useState("");
  const addStudent = useClassroomStore(
    (s) => s.addStudent
  );
  const selected = useClassroomStore(
    (s) => s.selectedClassroomId
  );

  if (!selected) return null;

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!name.trim()) return;
    addStudent(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded text-black"
        placeholder="Enter student name"
      />
      <button className="bg-green-600 text-white px-4 rounded">
        Add
      </button>
    </form>
  );
}