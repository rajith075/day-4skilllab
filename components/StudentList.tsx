"use client";

import { useClassroomStore } from "@/store/classroomStore";

interface StudentListProps {
  show: boolean;
}

export default function StudentList({ show }: StudentListProps) {
  const selected = useClassroomStore(
    (state) => state.selectedClassroomId
  );

  const students = useClassroomStore(
    (state) => state.students
  ); // ✅ subscribe directly to students

  const removeStudent = useClassroomStore(
    (state) => state.removeStudent
  );

  const moveStudent = useClassroomStore(
    (state) => state.moveStudent
  );

  const classrooms = useClassroomStore(
    (state) => state.classrooms
  );

  if (!show) return null;

  if (!selected) {
    return (
      <p className="p-4 text-gray-600">
        Please select a classroom first.
      </p>
    );
  }

  // ✅ derive locally instead of using store function
  const filteredStudents = students.filter(
    (s) => s.classroomId === selected
  );

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">
        Student Records
      </h2>

      {filteredStudents.length === 0 && (
        <p className="text-gray-500">
          No students added yet.
        </p>
      )}

      <div className="space-y-3">
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="flex justify-between items-center bg-white text-black p-3 rounded shadow-sm border"
          >
            <span className="font-medium">
              {student.name}
            </span>

            <div className="flex gap-3 items-center">
              {/* Move Dropdown */}
              <select
                value={student.classroomId}
                onChange={(e) =>
                  moveStudent(
                    student.id,
                    e.target.value
                  )
                }
                className="border px-2 py-1 rounded text-black"
              >
                {classrooms.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {/* Remove Button */}
              <button
                onClick={() =>
                  removeStudent(student.id)
                }
                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}