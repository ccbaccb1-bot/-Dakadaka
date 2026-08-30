import React from 'react';
import { motion } from 'motion/react';

export const FieldSquare = () => (
  <div className="relative w-full aspect-square border-4 border-massa-green bg-emerald-50/30 rounded-lg overflow-hidden shadow-inner">
    {/* X-Cross */}
    <div className="absolute inset-0 border-t-2 border-massa-green/30 rotate-45 origin-center scale-150" />
    <div className="absolute inset-0 border-t-2 border-massa-green/30 -rotate-45 origin-center scale-150" />
    
    {/* Center Circle */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/4 h-1/4 border-2 border-massa-green rounded-full flex items-center justify-center">
      <div className="w-2 h-2 bg-massa-green rounded-full" />
    </div>

    {/* Goals */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-4 bg-massa-gold rounded-b-md shadow-sm" />
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-4 bg-massa-gold rounded-t-md shadow-sm" />
    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-1/4 bg-massa-gold rounded-r-md shadow-sm" />
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-1/4 bg-massa-gold rounded-l-md shadow-sm" />
    
    {/* Labels */}
    <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-massa-green uppercase">Goal 1</div>
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-massa-green uppercase">Goal 3</div>
    <div className="absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold text-massa-green uppercase">Goal 4</div>
    <div className="absolute right-6 top-1/2 -translate-y-1/2 rotate-90 text-[10px] font-bold text-massa-green uppercase">Goal 2</div>
  </div>
);

export const FieldRectangle = ({ ratio = "2/1", label = "Team Play" }: { ratio?: string, label?: string }) => (
  <div className={`relative w-full bg-emerald-50/30 border-4 border-massa-green rounded-lg shadow-inner`} style={{ aspectRatio: ratio }}>
    <div className="absolute inset-y-0 left-1/2 border-l-2 border-massa-green/30" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/5 h-2/5 border-2 border-massa-green rounded-full" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-massa-green rounded-full" />
    
    {/* Goals */}
    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-1/3 bg-massa-gold rounded-r-sm" />
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-1/3 bg-massa-gold rounded-l-sm" />
    
    <div className="absolute bottom-2 right-2 text-[10px] font-bold text-massa-green/50 uppercase">{label}</div>
  </div>
);
