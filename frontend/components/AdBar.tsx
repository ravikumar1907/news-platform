'use client'
import React from 'react'
export default function AdBar({ side = 'left' }: { side?: 'left' | 'right' }) {
  return (
    <aside className={`sidebar-${side} bg-white border-r lg:flex hidden flex-col items-center p-2`}>
      <div className="mt-6 text-xs text-gray-500">Ad Inventory</div>
      <div className="flex-1 flex items-start justify-center p-2">
        <div className="w-full max-w-[160px] text-center text-gray-400 border rounded p-4">Skyscraper Ad<br/>160×600</div>
      </div>
      <div className="mb-6 text-xs text-gray-500">Contact sales for direct buys</div>
    </aside>
  )
}
