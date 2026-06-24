import React, { useState } from "react";
import { GraduationCap, Briefcase, Award, Phone, Download } from "lucide-react";
import resumePdf from "../assets/resume.pdf";
import siteData from "../data/siteData.json";

const Resume: React.FC = () => {
  const { personal, resume } = siteData;
  const [isExpanded, setIsExpanded] = useState(false);
  const displayedProjects = isExpanded ? resume.projects : resume.projects.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Resume</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Section */}
          <div>
            {/* Contact */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Phone className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">Contact</h3>
              </div>
              <div className="space-y-2 text-sm text-gray-700 ml-9">
                <p>
                  <strong>Phone:</strong>{" "}
                  <a
                    href={`tel:${personal.phone.replace(/[^+\d]/g, "")}`}
                    className="text-orange-600 hover:text-orange-700"
                  >
                    {personal.phone}
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-orange-600 hover:text-orange-700"
                  >
                    {personal.email}
                  </a>
                </p>
                <p>
                  <strong>Address:</strong> {personal.address}
                </p>
                <p>
                  <strong>Portfolio:</strong>{" "}
                  <a
                    href={personal.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700"
                  >
                    {personal.portfolioLabel || personal.portfolioUrl}
                  </a>
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">Skills</h3>
              </div>
              <ul className="text-sm text-gray-700 ml-9 list-disc space-y-1">
                {resume.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Briefcase className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Projects
                </h3>
              </div>
              <ul className="text-sm text-gray-700 ml-9 list-disc space-y-1">
                {displayedProjects.map((proj, index) => (
                  <li key={index}>
                    <span className="font-medium">{proj.name}</span> –{" "}
                    {proj.description}
                  </li>
                ))}
              </ul>
              {resume.projects.length > 3 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-2 ml-9 text-sm text-orange-600 hover:text-orange-700 underline font-medium block focus:outline-none"
                >
                  {isExpanded ? "View Less" : "View More"}
                </button>
              )}
            </div>

            {/* Download Resume */}
            <div className="flex items-center mt-6 ml-9">
              <Download className="w-5 h-5 text-orange-600 mr-2" />
              <a
                href={resumePdf}
                download={resume.downloadFileName}
                className="text-sm text-orange-600 hover:text-orange-700 underline"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Section */}
          <div>
            {/* Education */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <GraduationCap className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Education
                </h3>
              </div>
              <div className="space-y-4 border-l-2 border-orange-200 pl-4">
                {resume.education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-gray-900">
                      {edu.degree}
                    </h4>
                    <p className="text-orange-600 text-sm">
                      {edu.institution}
                    </p>
                    {edu.details && (
                      <p className="text-gray-700 text-sm">{edu.details}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
