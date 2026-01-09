import React from 'react';

export default function Card({ title, value, icon, type }) {
  return (
    <div className="flex flex-col justify-center items-center w-full sm:w-[260px] lg:w-[280px]
                    bg-white border border-gray-200 rounded-xl px-6 py-5
                    shadow-sm hover:shadow-md transition-all duration-300">

      <h3 className="text-sm font-medium text-gray-900 mb-2">
        {title}
      </h3>
      <span className={` text-2xl font-semibold text-green-600 ${type === 'expense' && 'text-red-600'}`}>
        {value}
      </span>

      {icon && (
        <div className="mt-3 text-3xl text-gray-800">
          {icon}
        </div>
      )}
    </div>
  );
}
