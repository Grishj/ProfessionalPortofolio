import React from "react";
import { Mail, MapPin, Building } from "lucide-react";
import profileImg from "../assets/profile.jpg";
import siteData from "../data/siteData.json";

const Home: React.FC = () => {
  const { personal, about } = siteData;

  const introHtml = about.intro.replace("{name}", personal.name);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About Me</h2>

            <div className="flex flex-col md:flex-row gap-6 mb-6">
              <div className="flex-shrink-0">
                <img
                  src={profileImg}
                  alt={`${personal.name} - ${personal.title}`}
                  className="w-48 h-60 object-cover rounded-lg shadow-md"
                />
              </div>

              <div className="flex-1">
                {/* Introduction */}
                <section className="mb-6">
                  <p
                    className="text-gray-700 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: introHtml }}
                  />
                </section>

                {/* Technical Expertise */}
                <section className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Technical Expertise
                  </h3>
                  <p
                    className="text-gray-700 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: about.technicalExpertise }}
                  />
                </section>

                {/* Philosophy & Portfolio */}
                <section className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Development Philosophy
                  </h3>
                  <p
                    className="text-gray-700 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: about.philosophy }}
                  />
                </section>

                {/* Current Learning */}
                <section className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Continuous Learning
                  </h3>
                  <p
                    className="text-gray-700 leading-relaxed mb-4"
                    dangerouslySetInnerHTML={{ __html: about.continuousLearning }}
                  />
                </section>

                {/* Call to Action */}
                <section>
                  <p
                    className="text-gray-700 leading-relaxed about-cta"
                    dangerouslySetInnerHTML={{ __html: about.callToAction }}
                  />
                </section>
              </div>
            </div>
          </div>

          {/* Contact Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Building
                    className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {personal.role}
                    </p>
                    <p className="text-sm text-gray-600">
                      {personal.roleSubtext}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin
                    className="w-5 h-5 text-orange-600 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm text-gray-600">{personal.location}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail
                    className="w-5 h-5 text-orange-600 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm text-orange-600 hover:text-orange-700 underline transition-colors"
                    aria-label={`Send email to ${personal.name}`}
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              {/* Optional: Add social links or additional info */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  {personal.availability}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Home;
