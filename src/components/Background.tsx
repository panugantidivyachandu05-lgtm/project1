import React from 'react';

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#020205] overflow-hidden">
      {/* Radial Gradient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-500/10 blur-[120px] rounded-full" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #fff 1px, transparent 1px),
            linear-gradient(to bottom, #fff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
        }}
      />
      
      {/* Moving Grid Lines (Neon) */}
      <div className="absolute inset-0">
        <div className="absolute w-full h-full [perspective:1000px]">
          <div 
            className="absolute inset-0 origin-bottom [transform:rotateX(60deg)] opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, #00f2fe 1px, transparent 1px),
                linear-gradient(to bottom, #00f2fe 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              animation: 'grid-move 20s linear infinite'
            }}
          />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 0 60px; }
        }
      `}} />
    </div>
  );
}
