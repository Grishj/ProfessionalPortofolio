import React from "react";
import { FileText, TrendingUp, Award, Users } from "lucide-react";
import siteData from "../data/siteData.json";

const Research: React.FC = () => {
  const { research } = siteData;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Research</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <FileText className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Research Interests
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {research.interests.map((interest, index) => (
                  <div key={index} className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {interest.title}
                    </h4>
                    <p className="text-gray-700 text-sm">
                      {interest.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-orange-600 mr-3" />
                <h3 className="text-xl font-semibold text-gray-800">
                  Recent Publications
                </h3>
              </div>

              <div className="space-y-4">
                {research.publications.map((pub, index) => (
                  <div key={index} className="border-l-4 border-orange-200 pl-4 py-2">
                    <h4 className="font-semibold text-gray-900">
                      {pub.title}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {pub.journal}
                    </p>
                    <p className="text-gray-700 text-sm mt-1">
                      {pub.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-orange-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Research Metrics
                  </h3>
                </div>

                <div className="space-y-4">
                  {research.metrics.map((metric, index) => (
                    <div key={index}>
                      <p className="text-2xl font-bold text-orange-600">
                        {metric.value}
                      </p>
                      <p className="text-gray-600 text-sm">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-orange-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-800">
                    Collaborations
                  </h3>
                </div>

                <div className="space-y-3 text-sm">
                  {research.collaborations.map((collab, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-gray-900">
                        {collab.title}
                      </h4>
                      <p className="text-gray-600">{collab.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;