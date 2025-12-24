import React, { useState, useEffect } from 'react';
import { Cake, Trash2 } from 'lucide-react';
import FileUpload from './components/FileUpload';
import BirthdayAlert from './components/BirthdayAlert';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);

  // Load data from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('birthdayApp_students');
    if (savedData) {
      try {
        setStudents(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
  }, []);

  const handleDataLoaded = (data) => {
    setStudents(data);
    localStorage.setItem('birthdayApp_students', JSON.stringify(data));
  };

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all student data?')) {
      setStudents([]);
      localStorage.removeItem('birthdayApp_students');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-pink-500 p-2 rounded-lg">
              <Cake className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-purple-600">
              Birthday Tracker
            </h1>
          </div>
          {students.length > 0 && (
            <button
              onClick={clearData}
              className="text-sm text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear Data
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Alerts Section */}
        <section>
          <BirthdayAlert students={students} />
        </section>

        {/* Upload Section */}
        <section>
          <FileUpload onDataLoaded={handleDataLoaded} />
        </section>

        {/* List Section */}
        {students.length > 0 && (
          <section>
            <StudentList students={students} />
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} Birthday Tracker App</p>
      </footer>
    </div>
  );
}

export default App;
