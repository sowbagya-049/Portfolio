import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const education = [
    {
      degree: "MSc Decision and Computing Science",
      institution: "Coimbatore Institute of Technology",
      duration: "07/2023 - present",
      location: "Coimbatore, India",
      cgpa: "9.17",
      status: "Current"
    },
    {
      degree: "Grade 12",
      institution: "Bharathi Matric Hr SEC School",
      duration: "06/2022 - 03/2023",
      location: "Palladam, India",
      cgpa: "87%",
      status: "Completed"
    }
  ];

  const interests = [
    "Full Stack Development",
    "Database Management System", 
    "Data Structures and Algorithms"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A passionate computer science student with a strong foundation in software development 
            and database management, always eager to learn and tackle new challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
              <GraduationCap className="text-blue-600" size={28} />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      edu.status === 'Current' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {edu.status}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 mb-3">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{edu.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="text-sm font-medium text-gray-700">
                      Grade: <span className="text-blue-600 font-semibold">{edu.cgpa}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Goals */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Interests & Focus Areas</h3>
            <div className="space-y-4">
              {interests.map((interest, index) => (
                <div key={index} className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-4 border-l-4 border-teal-400">
                  <p className="text-lg font-medium text-gray-800">{interest}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Professional Experience</h4>
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-800">Designer</p>
                <p className="text-gray-600">Datalytics club-CIT</p>
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar size={14} />
                  06/2025 - 05/2026
                </p>
              </div>
            </div>

            <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Certifications</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <p className="text-gray-800">NPTEL - Database Management Systems</p>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <p className="text-gray-800">Computing Research Day '24 - Tech Research Poster Presentation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;