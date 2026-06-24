import React from "react";
import siteData from "../data/siteData.json";

const Teaching: React.FC = () => {
  const { teaching } = siteData;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          {teaching.title}
        </h2>

        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            {teaching.subtitle}
          </h3>

          {teaching.courseData.map((yearData, yearIndex) => (
            <div key={yearIndex} className="mb-8">
              <h4 className="text-xl font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                {yearData.year}
              </h4>

              <ul className="space-y-3">
                {yearData.courses.map((course, courseIndex) => (
                  <li
                    key={courseIndex}
                    className="flex flex-col sm:flex-row sm:items-start"
                  >
                    <span className="font-medium text-orange-600 sm:w-64 sm:flex-shrink-0 mb-1 sm:mb-0">
                      {course.name}
                    </span>
                    <span className="text-gray-700 sm:ml-4">
                      {course.details}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-orange-50 rounded-lg p-6 border-l-4 border-orange-400">
          <h4 className="text-lg font-semibold text-gray-900 mb-2">
            Teaching Philosophy
          </h4>
          <p className="text-gray-700 leading-relaxed">
            {teaching.philosophy}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Teaching;
