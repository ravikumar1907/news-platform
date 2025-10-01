'use client'
import Image from 'next/image'
import React from 'react'
export default function ArticleCard({ article }) {
  const published = article.published_at ? new Date(article.published_at).toLocaleString() : ''
  return (
    <article className="bg-white rounded-2xl shadow-sm overflow-hidden border">
      <div className="relative h-40 w-full">
        <Image src={article.image || '/images/placeholder-16-9.png'} alt={article.title || 'article'} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
          <span className="px-2 py-1 bg-gray-100 rounded-full text-[11px]">{article.category || 'News'}</span>
          <span>{published}</span>
        </div>
        <h3 className="font-semibold leading-snug text-gray-900">{article.title}</h3>
        <p className="mt-2 text-sm text-gray-600">{article.summary}</p>
        <div className="mt-3 flex items-center justify-between">
          <button className="text-sm font-medium text-indigo-600 hover:underline">Read more</button>
          <span className="text-xs text-gray-400">3 min</span>
        </div>
      </div>
    </article>
  )
}
