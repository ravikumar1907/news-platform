'use client'
import React from 'react'
export default function AdSlot({ size = 'native' }: { size?: 'leaderboard' | 'skyscraper' | 'native' | 'small' }) {
  const dims = { leaderboard:{w:'100%',h:90,label:'Leaderboard 728×90 (responsive)'}, skyscraper:{w:160,h:600,label:'Skyscraper 160×600'}, native:{w:'100%',h:120,label:'Native / Inline'}, small:{w:300,h:250,label:'MPU 300×250'} }[size]
  return (<div role="region" aria-label={`Ad slot ${size}`} className="flex items-center justify-center text-gray-400" style={{ width: dims.w==='100%'?'100%':`${dims.w}px`, minHeight:`${dims.h}px` }}>
    <div className="text-center"><div className="text-sm font-medium text-gray-500">Ad slot</div><div className="text-xs text-gray-400">{dims.label}</div></div>
  </div>)
}
