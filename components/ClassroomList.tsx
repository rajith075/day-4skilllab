"use client";

import { useEffect, useState } from "react";
import { useClassroomStore } from "@/store/classroomStore";

export default function ClassroomList() {
  const classrooms = useClassroomStore((s) => s.classrooms);
  const selected = useClassroomStore((s) => s.selectedClassroomId);
  const setSelected = useClassroomStore((s) => s.setSelectedClassroom);
  const students = useClassroomStore((s) => s.students); // ✅ subscribe to students

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-4">
      <h2 className="font-semibold mb-3">Classrooms</h2>

      <div className="flex gap-3">
        {classrooms.map((c) => {
          // ✅ derive count locally
          const count = students.filter(
            (s) => s.classroomId === c.id
          ).length;

          return (
            <button
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`px-4 py-2 border rounded ${
                selected === c.id
                  ? "bg-blue-600 text-white"
                  : "bg-white text-black"
              }`}
            >
              {c.name} ({count}/{c.capacity})
            </button>
          );
        })}
      </div>
    </div>
  );
}