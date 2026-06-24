import React from "react";
import siteData from "../data/siteData.json";

const Learning: React.FC = () => {
  const { learning } = siteData;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          {learning.title}
        </h2>

        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            {learning.subtitle}
          </h3>

          {learning.courseData.map((yearData, yearIndex) => (
            <div key={yearIndex} className="mb-8">
              <h4 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                {yearData.year}
              </h4>

              <ul className="space-y-4">
                {yearData.courses.map((course, courseIndex) => (
                  <li
                    key={courseIndex}
                    className="flex flex-col sm:flex-row sm:items-start bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <span className="font-medium text-orange-600 sm:w-72 sm:flex-shrink-0 mb-2 sm:mb-0 text-sm">
                      {course.name}
                    </span>
                    <span className="text-gray-700 sm:ml-4 text-sm leading-relaxed">
                      {course.details}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-400">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">
              Current Focus Areas
            </h4>
            <ul className="text-gray-700 text-sm space-y-2">
              {learning.focusAreas.map((area, index) => (
                <li key={index}>• {area}</li>
              ))}
            </ul>
          </div>

          <div className="bg-green-50 rounded-lg p-6 border-l-4 border-green-400">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">
              Upcoming Learning Goals
            </h4>
            <ul className="text-gray-700 text-sm space-y-2">
              {learning.upcomingGoals.map((goal, index) => (
                <li key={index}>• {goal}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-400">
          <h4 className="text-lg font-semibold text-gray-900 mb-3">
            Learning Philosophy
          </h4>
          <p className="text-gray-700 leading-relaxed text-sm">
            {learning.philosophy}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Learning;
