import React from 'react';

interface Props {
  id?: string;
  title: string;
  children: React.ReactNode;
  bgColor?: string;
}

const Section: React.FC<Props> = ({ id, title, children, bgColor = "bg-white" }) => {
  return (
    <section id={id} className={`py-12 md:py-16 ${bgColor} border-b border-gray-100`}>
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 border-l-4 border-blue-500 pl-4">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
};

export default Section;