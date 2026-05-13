import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Share2, Bookmark, Clock, User, Facebook, Twitter, Linkedin } from 'lucide-react';
import { BLOG_POSTS } from '../data';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Post not found</h2>
          <Link to="/blog" className="text-black underline">Return to blog</Link>
        </div>
      </div>
    );
  }

  // Helper to split content into paragraphs for demo rendering
  const paragraphs = post.content.split('\n\n').filter(p => p.trim() !== '');

  return (
    <div className="bg-canvas min-h-screen pb-24">
      <article className="pt-20">
        <header className="mx-auto max-w-4xl px-6 lg:px-12 mb-20 text-center">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-ink-subtle hover:text-ink transition-colors mb-12"
          >
            <ChevronLeft size={14} /> Back to Archive
          </Link>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink bg-divider px-2.5 py-1">
              {post.category}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-subtle">
              {post.date}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extralight text-ink leading-tight mb-12 tracking-tighter">
            {post.title}
          </h1>

          <div className="flex flex-col items-center justify-center gap-4 pb-12 border-b border-divider">
            <div className="flex items-center gap-3">
               <span className="text-[11px] font-bold uppercase tracking-widest text-ink">Author: {post.author}</span>
            </div>
            <div className="flex items-center gap-4 text-ink-subtle">
               <Share2 size={16} className="cursor-pointer hover:text-ink" />
               <Bookmark size={16} className="cursor-pointer hover:text-ink" />
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-6 lg:px-12 mb-24">
          <motion.img 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            src={post.image} 
            alt={post.title}
            className="w-full aspect-[21/9] object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-1000"
          />
        </section>

        <div className="mx-auto max-w-3xl px-6 lg:px-12">
          <div className="prose prose-slate prose-lg max-w-none">
            {paragraphs.map((para, i) => {
              if (para.startsWith('##')) {
                return (
                  <h2 key={i} className="text-3xl font-light text-ink mt-16 mb-8 tracking-tight border-l-4 border-divider pl-6">
                    {para.replace('##', '').trim()}
                  </h2>
                );
              }
              return (
                <p key={i} className="text-ink-muted leading-relaxed mb-8 text-xl font-light">
                  {para.trim()}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* Suggested Articles */}
      <section className="bg-gray-50/50 py-24 mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-serif font-bold mb-12">More to explore</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {BLOG_POSTS.filter(p => p.id !== id).slice(0, 3).map((p, i) => (
              <div key={p.id} className="group cursor-pointer" onClick={() => navigate(`/post/${p.id}`)}>
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img src={p.image} className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-serif font-bold group-hover:text-gray-600 transition-colors line-clamp-2">{p.title}</h3>
                <p className="text-sm text-gray-400 mt-2">{p.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
