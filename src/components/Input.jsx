import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder }) => {
  const id = label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border p-2 rounded focus:ring focus:ring-blue-200"
      />
    </div>
  );
};

export default Input;
