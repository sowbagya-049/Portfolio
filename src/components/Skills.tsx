import React from 'react';
import { Code, Database, Monitor, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="text-blue-600" size={24} />,
      skills: [
        { name: "Python", level: 90 },
        { name: "Java", level: 85 },
        { name: "C", level: 80 },
        { name: "R", level: 70 },
        { name: "SQL", level: 85 }
      ],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Database & Tools",
      icon: <Database className="text-purple-600" size={24} />,
      skills: [
        { name: "MySQL", level: 85 },
        { name: "Oracle", level: 75 },
        { name: "VS Code", level: 90 },
        { name: "Jupyter Notebook", level: 80 }
      ],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Web Technologies",
      icon: <Monitor className="text-green-600" size={24} />,
      skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "PHP", level: 80 },
        { name: "JavaScript", level: 75 }
      ],
      gradient: "from-green-500 to-teal-500"
    },
    {
      title: "Soft Skills",
      icon: <Users className="text-orange-600" size={24} />,
      skills: [
        { name: "Collaboration", level: 95 },
        { name: "Task Coordination", level: 90 },
        { name: "Efficient Scheduling", level: 85 },
        { name: "Flexibility", level: 88 }
      ],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and soft skills developed through 
            academic projects and practical experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6">
                {category.icon}
                <h3 className="text-2xl font-bold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-800">{skill.name}</span>
                      <span className="text-sm text-gray-600">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`bg-gradient-to-r ${category.gradient} h-3 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Areas of Interest</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Full Stack Development",
              "Database Management Systems",
              "Data Structures & Algorithms",
              "Web Application Development",
              "Desktop Application Development",
              "System Design",
              "Problem Solving",
              "Team Leadership"
            ].map((interest, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800 rounded-full text-sm font-medium hover:shadow-md transition-shadow duration-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;