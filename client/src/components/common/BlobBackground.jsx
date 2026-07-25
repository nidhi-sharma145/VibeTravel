import React from 'react';

export default function BlobBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Cyan Blob Top Right */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-cyan/20 rounded-full blur-[120px] animate-pulse-glow" />
      {/* Purple Blob Middle Left */}
      <div className="absolute top-1/3 -left-32 w-[30rem] h-[30rem] bg-brand-purple/20 rounded-full blur-[140px] animate-blob-spin" />
      {/* Emerald Blob Bottom Right */}
      <div className="absolute -bottom-32 right-1/4 w-[28rem] h-[28rem] bg-brand-emerald/15 rounded-full blur-[130px] animate-pulse-glow" />
      {/* Blue Radial Glow Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-brand-blue/10 rounded-full blur-[160px]" />
    </div>
  );
}
