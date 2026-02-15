'use client';

import { useEffect, useState } from 'react';

export default function Loading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          return 0;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 200);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-950 dark:via-purple-950 dark:to-slate-950 relative overflow-hidden flex items-center justify-center">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-20 h-20 bg-white/10 dark:bg-white/5 rounded-full top-1/4 left-1/4 animate-float"></div>
        <div className="absolute w-32 h-32 bg-purple-400/10 dark:bg-purple-400/5 rounded-full top-1/3 right-1/4 animate-float-delayed"></div>
        <div className="absolute w-16 h-16 bg-white/10 dark:bg-white/5 rounded-full bottom-1/3 left-1/5 animate-float-slow"></div>
        <div className="absolute w-24 h-24 bg-purple-300/10 dark:bg-purple-300/5 rounded-full bottom-1/4 right-1/4 animate-float-delayed-2"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-md mx-auto px-4">
        {/* Hotel Logo Animation */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto animate-pulse-slow">
            {/* Hotel Building */}
            <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-100 dark:from-gray-100 dark:to-gray-200 rounded-t-xl shadow-2xl">
              {/* Roof */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[68px] border-r-[68px] border-b-[24px] border-l-transparent border-r-transparent border-b-amber-500 dark:border-b-amber-600 animate-glow-subtle"></div>

              {/* Windows with sequential lighting */}
              <div className="absolute top-4 left-6 right-6 bottom-10 grid grid-cols-3 gap-2">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-purple-600 to-purple-800 dark:from-purple-700 dark:to-purple-900 rounded animate-window-light"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  ></div>
                ))}
              </div>

              {/* Door */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-10 bg-gradient-to-b from-amber-500 to-amber-600 dark:from-amber-600 dark:to-amber-700 rounded-t-lg">
                <div className="absolute top-1/2 right-1 w-1 h-1 bg-white rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Star Rating with Sequential Animation */}
        <div className="flex justify-center gap-2 mb-8">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className="text-3xl text-amber-400 dark:text-amber-500 animate-star-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Loading Text */}
        <h2 className="text-2xl md:text-3xl font-semibold text-white dark:text-gray-100 mb-3 animate-fade-in">
          Preparing Your Stay
        </h2>

        <p className="text-gray-200 dark:text-gray-300 text-sm md:text-base mb-8 animate-fade-in-delayed">
          <span className="inline-block animate-bounce-dot">.</span>
          <span className="inline-block animate-bounce-dot" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="inline-block animate-bounce-dot" style={{ animationDelay: '0.4s' }}>.</span>
        </p>

        {/* Progress Bar */}
        <div className="w-full max-w-xs mx-auto mb-6">
          <div className="h-2 bg-white/20 dark:bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 dark:from-amber-500 dark:via-amber-600 dark:to-amber-700 rounded-full transition-all duration-300 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
          <p className="text-xs text-gray-300 dark:text-gray-400 mt-2 text-center font-mono">
            {Math.round(progress)}%
          </p>
        </div>

        {/* Rotating Spinner */}
        <div className="flex justify-center mb-6">
          <div className="relative w-16 h-16">
            {/* Outer Ring */}
            <div className="absolute inset-0 border-4 border-white/20 dark:border-white/10 rounded-full"></div>
            {/* Spinning Ring */}
            <div className="absolute inset-0 border-4 border-transparent border-t-amber-500 dark:border-t-amber-600 rounded-full animate-spin"></div>
            {/* Inner Pulsing Dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-amber-500 dark:bg-amber-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Loading Messages */}
        <div className="text-sm text-gray-300 dark:text-gray-400 animate-fade-in-delayed-2">
          <p className="animate-text-slide">Setting up your luxury experience</p>
        </div>
      </div>

      {/* Decorative Light Beams */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent animate-pulse"></div>
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-purple-400/10 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-30px) rotate(180deg);
            opacity: 0.6;
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-40px) rotate(-180deg);
            opacity: 0.7;
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.25;
          }
          50% {
            transform: translateY(-20px) rotate(90deg);
            opacity: 0.5;
          }
        }

        @keyframes float-delayed-2 {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.35;
          }
          50% {
            transform: translateY(-35px) rotate(-90deg);
            opacity: 0.65;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.9;
          }
        }

        @keyframes glow-subtle {
          0%, 100% {
            filter: drop-shadow(0 0 5px rgba(251, 191, 36, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 15px rgba(251, 191, 36, 0.6));
          }
        }

        @keyframes window-light {
          0%, 100% {
            opacity: 0.6;
            box-shadow: 0 0 5px rgba(147, 51, 234, 0.3);
          }
          50% {
            opacity: 1;
            box-shadow: 0 0 20px rgba(147, 51, 234, 0.8);
          }
        }

        @keyframes star-bounce {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-10px) scale(1.2);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-delayed {
          0% {
            opacity: 0;
          }
          50% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes fade-in-delayed-2 {
          0% {
            opacity: 0;
          }
          70% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes bounce-dot {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes text-slide {
          0%, 100% {
            opacity: 1;
            transform: translateY(0);
          }
          50% {
            opacity: 0.7;
            transform: translateY(-3px);
          }
        }

        .animate-float {
          animation: float 20s infinite ease-in-out;
        }

        .animate-float-delayed {
          animation: float-delayed 18s infinite ease-in-out;
        }

        .animate-float-slow {
          animation: float-slow 25s infinite ease-in-out;
        }

        .animate-float-delayed-2 {
          animation: float-delayed-2 22s infinite ease-in-out;
        }

        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }

        .animate-glow-subtle {
          animation: glow-subtle 2s ease-in-out infinite;
        }

        .animate-window-light {
          animation: window-light 2s ease-in-out infinite;
        }

        .animate-star-bounce {
          animation: star-bounce 1.5s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in-delayed 2s ease-out;
        }

        .animate-fade-in-delayed-2 {
          animation: fade-in-delayed-2 2.5s ease-out;
        }

        .animate-bounce-dot {
          animation: bounce-dot 1.4s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        .animate-text-slide {
          animation: text-slide 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}