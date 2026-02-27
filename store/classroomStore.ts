import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Student, Classroom } from "@/types";

interface ClassroomState {
  students: Student[];
  classrooms: Classroom[];
  selectedClassroomId: string | null;

  setSelectedClassroom: (id: string) => void;
  addStudent: (name: string) => void;
  removeStudent: (id: string) => void;
  moveStudent: (studentId: string, classroomId: string) => void;

  getTotalStudents: () => number;
  getStudentsByClassroom: (id: string) => Student[];
}

export const useClassroomStore = create<ClassroomState>()(
  persist(
    (set, get) => ({
      students: [],

      classrooms: [
        { id: "1", name: "Class A", capacity: 100 },
        { id: "2", name: "Class B", capacity: 100 },
      ],

      selectedClassroomId: null,

      setSelectedClassroom: (id) =>
        set({ selectedClassroomId: id }),

      addStudent: (name) => {
        const { students, selectedClassroomId, classrooms } = get();
        if (!selectedClassroomId) return;

        const classroom = classrooms.find(
          (c) => c.id === selectedClassroomId
        );

        const studentsInClass = students.filter(
          (s) => s.classroomId === selectedClassroomId
        );

        if (
          classroom &&
          studentsInClass.length >= classroom.capacity
        ) {
          alert("Classroom capacity reached!");
          return;
        }

        const newStudent: Student = {
          id: crypto.randomUUID(),
          name,
          classroomId: selectedClassroomId,
          attendance: "absent",
        };

        set({ students: [...students, newStudent] });
      },

      removeStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),

      moveStudent: (studentId, classroomId) =>
        set((state) => ({
          students: state.students.map((s) =>
            s.id === studentId ? { ...s, classroomId } : s
          ),
        })),

      getTotalStudents: () => get().students.length,

      getStudentsByClassroom: (id) =>
        get().students.filter((s) => s.classroomId === id),
    }),
    {
      name: "classroom-storage",

      // ⭐ DO NOT use skipHydration
      partialize: (state) => ({
        students: state.students,
        selectedClassroomId: state.selectedClassroomId,
      }),
    }
  )
);