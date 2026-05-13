import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, Grid, List as ListIcon } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import BlogCard from '../components/BlogCard';

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategory = searchParams.get('cat') || 'All';
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Design', 'Technology', 'Lifestyle', 'Travel'];

  const filteredPosts = currentCategory === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === currentCategory);

  return (
    <div className="min-h-screen bg-canvas pt-20 pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 border-b border-divider pb-12">
          <h1 className="text-5xl md:text-6xl font-extralight tracking-tighter mb-6">Archive</h1>
          <p className="text-ink-muted max-w-xl font-light leading-relaxed">
            A comprehensive record of curated stories and research. 
            Filtered by theme, organized for clarity.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSearchParams(cat === 'All' ? {} : { cat })}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all whitespace-nowrap pb-1 border-b-2 ${
                  currentCategory === cat 
                    ? 'border-ink text-ink' 
                    : 'border-transparent text-ink-subtle hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-ink-subtle uppercase tracking-[0.2em] text-[10px] font-bold">
            <span className="hidden sm:inline">View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`transition-all ${viewMode === 'grid' ? 'text-ink underline underline-offset-4' : 'hover:text-ink'}`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`transition-all ${viewMode === 'list' ? 'text-ink underline underline-offset-4' : 'hover:text-ink'}`}
            >
              List
            </button>
          </div>
        </div>

        {/* Grid/List */}
        {filteredPosts.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16" 
            : "flex flex-col gap-12 max-w-4xl"
          }>
            {filteredPosts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-500">No stories found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
