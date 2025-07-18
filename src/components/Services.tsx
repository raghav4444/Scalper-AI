import React, { useEffect, useState, useRef } from 'react';
import { Eye, Glasses, Calendar, Activity, Search, Stethoscope } from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import ServiceCard from './ui/ServiceCard';

const Services: React.FC = () => {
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

  const services = [
    {
      icon: <Eye className="w-10 h-10 text-blue-600" />,
      title: 'Comprehensive Eye Exams',
      description: 'Thorough assessment of your vision and eye health using advanced diagnostic technology.',
    },
    {
      icon: <Glasses className="w-10 h-10 text-blue-600" />,
      title: 'Eyewear Fitting',
      description: 'Expert fitting for glasses and contact lenses tailored to your unique vision needs.',
    },
    {
      icon: <Calendar className="w-10 h-10 text-blue-600" />,
      title: 'Laser Eye Surgery',
      description: 'State-of-the-art laser procedures to correct refractive errors and improve vision.',
    },
    {
      icon: <Activity className="w-10 h-10 text-blue-600" />,
      title: 'Glaucoma Treatment',
      description: 'Advanced care and management for patients with glaucoma to prevent vision loss.',
    },
    {
      icon: <Search className="w-10 h-10 text-blue-600" />,
      title: 'Cataract Surgery',
      description: 'Modern surgical techniques to remove cataracts and restore clear vision.',
    },
    {
      icon: <Stethoscope className="w-10 h-10 text-blue-600" />,
      title: 'Pediatric Eye Care',
      description: 'Specialized vision care for children to support healthy visual development.',
    }
  ];

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="py-16 md:py-24 bg-white"
    >
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle 
          title="Our Services" 
          subtitle="Comprehensive Eye Care Solutions"
          isVisible={isVisible}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;