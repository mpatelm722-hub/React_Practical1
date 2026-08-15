import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      <div className="max-w-4xl w-full">

        {/* Top Label */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            React Application
          </span>
        </div>

        {/* Main Content */}
        <div className="border-l-4 border-cyan-400 pl-8">

          <h1 className="text-6xl md:text-7xl font-black text-white tracking-tight">
            Welcome
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-400 mt-2">
            to React<span className="text-cyan-400">.</span>
          </h2>

          <p className="text-slate-300 text-lg leading-8 mt-8 max-w-2xl">
            My First React Application
          </p>

          <p className="text-slate-500 text-base leading-7 max-w-2xl mt-3">
            This is a simple React application created using JSX and
            functional components. React makes it easy to build
            interactive user interfaces.
          </p>

          {/* Button Section */}
          <div className="flex gap-4 mt-8">

            <button className="px-7 py-3 bg-cyan-400 text-slate-950 font-bold rounded-lg hover:bg-cyan-300 hover:-translate-y-1 transition-all duration-300">
              Get Started →
            </button>

            <button className="px-7 py-3 border border-slate-700 text-slate-300 font-semibold rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300">
              Learn More
            </button>

          </div>

        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-cyan-400 transition">
            <div className="text-2xl mb-2">⚛️</div>
            <h3 className="text-white font-bold">JSX</h3>
            <p className="text-slate-500 text-sm mt-1">
              Write UI using JavaScript syntax.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-purple-400 transition">
            <div className="text-2xl mb-2">🧩</div>
            <h3 className="text-white font-bold">Components</h3>
            <p className="text-slate-500 text-sm mt-1">
              Build reusable UI components.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-pink-400 transition">
            <div className="text-2xl mb-2">🚀</div>
            <h3 className="text-white font-bold">Fast</h3>
            <p className="text-slate-500 text-sm mt-1">
              Create modern interactive apps.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;