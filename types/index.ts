export interface Student {
  id: string;
  name: string;
  classroomId: string;
  attendance: "present" | "absent";
}

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
}