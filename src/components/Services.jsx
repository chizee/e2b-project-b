import React from 'react';

const Services = () => {
  const services = [
    {
      title: "Digital Graphic Art",
      description: "High-quality digital artwork that captivates and communicates your brand story with stunning visual impact.",
      features: ["Custom Illustrations", "Brand Identity Design", "Digital Paintings", "Abstract Art"],
      icon: "🎨"
    },
    {
      title: "Dynamic Websites",
      description: "Modern, responsive websites that seamlessly adapt to any device while delivering exceptional user experiences.",
      features: ["Responsive Design", "Performance Optimization", "CMS Integration", "SEO Ready"],
      icon: "💻"
    },
    {
      title: "Premium Video Content",
      description: "Engaging video content that tells your story and drives meaningful connections with your audience.",
      features: ["Motion Graphics", "Brand Videos", "Social Media Content", "Animation"],
      icon: "🎬"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive digital solutions to elevate your brand and engage your audience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-emerald-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;