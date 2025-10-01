'use client'
import React from 'react'
export default function NewsMarquee({ items = [] }: { items?: Array<any> }) {
  return (
    <div className="news-marquee bg-white rounded-md overflow-hidden border">
      <div className="track flex items-center">
        {items.concat(items).map((it, idx) => (
          <div key={idx} className="item flex items-center bg-white rounded shadow-sm p-2">
            <img src={it.image || '/images/placeholder-16-9.png'} alt={it.title} className="h-16 w-28 object-cover rounded mr-3" />
            <div className="text-sm"><div className="font-medium">{it.title}</div><div className="text-xs text-gray-500">{it.summary}</div></div>
          </div>
        ))}
      </div>
    </div>
  )
}
