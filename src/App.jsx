import React from "react";

function App() {
  const student = {
    name: "Anushka Soni",
    regNo: "22BCS1234",
    department: "CSE",
  };

  const subjects = [
    { name: "Data Structures", attendance: 85 },
    { name: "Operating Systems", attendance: 72 },
    { name: "Computer Networks", attendance: 55 },
    { name: "Database Systems", attendance: 90 },
    { name: "Software Engineering", attendance: 65 },
  ];

  const getColorClasses = (percentage) => {
    if (percentage > 75) {
      return "bg-green-100 border-green-600 text-green-800";
    } else if (percentage >= 60) {
      return "bg-yellow-100 border-yellow-500 text-yellow-800";
    } else {
      return "bg-red-100 border-red-600 text-red-800";
    }
  };

  const getStatusText = (percentage) => {
    if (percentage > 75) return "Good Standing";
    if (percentage >= 60) return "Warning Zone";
    return "Critical";
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      
      {/* Navigation Bar */}
      <nav className="bg-pink-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <h1 className="text-xl font-bold">
            Student Attendance Dashboard
          </h1>
          <div className="mt-2 md:mt-0 text-sm">
            <p><span className="font-semibold">Name:</span> {student.name}</p>
            <p><span className="font-semibold">Register No:</span> {student.regNo}</p>
            <p><span className="font-semibold">Department:</span> {student.department}</p>
          </div>
        </div>
      </nav>

      {/* Content Section */}
      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Subject Attendance
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className={`border-l-4 p-5 rounded-xl shadow-md ${getColorClasses(
                subject.attendance
              )}`}
            >
              <h3 className="text-lg font-bold">
                {subject.name}
              </h3>
              <p className="text-3xl font-bold mt-3">
                {subject.attendance}%
              </p>
              <p className="mt-2 text-sm">
                {getStatusText(subject.attendance)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;