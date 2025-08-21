import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Greenline Studio
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              We're a passionate team of designers, developers, and creative thinkers dedicated to bringing your digital vision to life. With over 5 years of experience, we've helped 150+ clients transform their ideas into impactful digital experiences.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our approach combines cutting-edge technology with creative excellence, ensuring every project not only looks stunning but drives real results for your business.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-emerald-600">500+</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-emerald-600">150+</div>
                <div className="text-gray-600">Clients</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop" 
              alt="Our workspace"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;