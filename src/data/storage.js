const PREFIX = "sms_v1_";

export function readData(key, fallback = []) {
  try {
    const value = localStorage.getItem(PREFIX + key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function writeData(key, value) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value));
}

export function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function seedData() {
  const defaults = {
    students: [
      { id: "s-1001", studentId: "STU-1001", name: "Mekdes Alemu", email: "mekdes@example.com", phone: "0911000001", gender: "Female", department: "Software Engineering", year: "2", status: "Active" },
      { id: "s-1002", studentId: "STU-1002", name: "Dawit Bekele", email: "dawit@example.com", phone: "0911000002", gender: "Male", department: "Computer Science", year: "3", status: "Active" },
      { id: "s-1003", studentId: "STU-1003", name: "Hana Tesfaye", email: "hana@example.com", phone: "0911000003", gender: "Female", department: "Information Technology", year: "1", status: "Inactive" }
    ],
    departments: [
      { id: "d-1", name: "Software Engineering", code: "SE", head: "Dr. Abebe", description: "Software design and development" },
      { id: "d-2", name: "Computer Science", code: "CS", head: "Dr. Selam", description: "Computing fundamentals" },
      { id: "d-3", name: "Information Technology", code: "IT", head: "Mr. Tadesse", description: "IT systems and services" }
    ],
    courses: [
      { id: "c-1", code: "SWE201", name: "Object Oriented Programming", department: "Software Engineering", credit: "3", instructor: "Mr. Bekele" },
      { id: "c-2", code: "DB202", name: "Database Systems", department: "Computer Science", credit: "4", instructor: "Ms. Hana" }
    ],
    attendance: [],
    marks: []
  };
  Object.entries(defaults).forEach(([key, value]) => {
    if (localStorage.getItem(PREFIX + key) === null) writeData(key, value);
  });
}