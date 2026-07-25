import React from "react";

const App = () => {
  return (
    <div className="h-screen w-full bg-gray-900">
      <ol className="text-white">
        <li>
          tailwind version may change so, need to check the installation step on
          the website.
        </li>
        <li>install tailwind </li>
        <li>
          in vite.config.js - vite Configuration file need to import tailwind
        </li>
        <li>index.css file need to @import "tailwindcss";</li>
      </ol>
    </div>
  );
};

export default App;
