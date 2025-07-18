import React, { useEffect, useState, useRef } from "react";
import SectionTitle from "./ui/SectionTitle";
import { Award, CheckCircle, Clock, MapPin } from "lucide-react";

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  const features = [
    {
      icon: <Award className="w-5 h-5 text-blue-600" />,
      title: "25+ Years of Excellence",
      description: "Providing expert eye care services since 1998",
    },
    {
      icon: <CheckCircle className="w-5 h-5 text-blue-600" />,
      title: "Certified Specialists",
      description: "Team of board-certified ophthalmologists",
    },
    {
      icon: <Clock className="w-5 h-5 text-blue-600" />,
      title: "Flexible Appointments",
      description: "Extended hours to accommodate your schedule",
    },
    {
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
      title: "Multiple Locations",
      description: "Convenient clinics throughout the city",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-16 md:py-24 bg-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle
          title="About Augen"
          subtitle="Excellence in Eye Care"
          isVisible={isVisible}
          centered={false}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center">
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.pexels.com/photos/4226119/pexels-photo-4226119.jpeg"
                  alt="Modern eye clinic"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-lg p-5 max-w-xs">
                <p className="text-2xl font-bold text-blue-600">10,000+</p>
                <p className="text-gray-700">Satisfied patients annually</p>
              </div>
            </div>
          </div>

          <div
            className={`space-y-6 transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <h3 className="text-2xl font-bold text-gray-900">
              Leading Provider of Premium Eye Care Services
            </h3>
            <p className="text-gray-700 leading-relaxed">
              At Augen, we combine cutting-edge technology with compassionate
              care to provide the highest quality eye health services. Our
              mission is to improve the quality of life for our patients through
              excellent vision care.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With a team of highly skilled specialists and state-of-the-art
              equipment, we offer comprehensive solutions for all your eye care
              needs, from routine exams to complex surgical procedures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="mt-1 bg-blue-100 rounded-full p-2 flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
