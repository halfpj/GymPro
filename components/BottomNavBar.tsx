import React from 'react';

const BottomNavBar: React.FC = () => {
  // This is a placeholder component.
  // In a full app, it would handle navigation between different sections.
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 md:hidden">
      <div className="container mx-auto px-4 h-16 flex justify-around items-center">
        <button className="flex flex-col items-center justify-center text-cyan-400">
          {/* Example Icon */}
          <svg className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-xs font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center text-gray-400 hover:text-white">
          {/* Example Icon */}
          <svg className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
          <span className="text-xs font-medium">Workouts</span>
        </button>
        <button className="flex flex-col items-center justify-center text-gray-400 hover:text-white">
          {/* Example Icon */}
          <svg className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-xs font-medium">Profile</span>
        </button>
      </div>
    </footer>
  );
};

export default BottomNavBar;
