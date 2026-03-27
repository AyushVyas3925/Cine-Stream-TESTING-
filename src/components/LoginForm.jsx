import React, { useState } from 'react';

const LoginForm = () => {
  const [username, setUsername] = useState('');

  return (
    <form className="p-4 border rounded max-w-sm">
      <div className="mb-4">
        <label htmlFor="username" className="block mb-1">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          className="w-full border p-2 rounded"
        />
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Login
      </button>
    </form>
  );
};

export default LoginForm;
