import React from 'react';

const Title = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-8 px-4">
      <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
        {title}
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
};

export default Title;
