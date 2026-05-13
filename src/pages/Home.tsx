import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data';
import BlogCard from '../components/BlogCard';

export default function Home() {
  const featuredPost = BLOG_POSTS[0];
  const recentPosts = BLOG_POSTS.slice(1, 4);

  return (
    <div className="flex flex-col">
      {/* Featured Header / Hero */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 pt-16 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-16 border-b border-divider">
        <div className="lg:col-span-7 flex flex-col justify-center lg:pr-12 lg:border-r lg:border-divider">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex gap-4 items-center"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink-subtle bg-divider px-2.5 py-1">
              Featured Story
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-ink-subtle">
              {featuredPost.date}
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-extralight leading-[1.1] tracking-tighter text-ink mb-10"
          >
            {featuredPost.title.split('Minimalist').map((part, i) => (
              i === 0 ? <span key={i}>{part}</span> : <span key={i}><span className="italic font-serif">Minimalist</span>{part}</span>
            ))}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-light text-ink-muted leading-relaxed mb-12 max-w-lg"
          >
            {featuredPost.excerpt}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              to={`/post/${featuredPost.id}`}
              className="group flex items-center gap-6 text-sm font-medium tracking-widest uppercase"
            >
              Read Full Article
              <span className="w-12 h-[1px] bg-ink block group-hover:w-20 transition-all duration-500"></span>
            </Link>
          </motion.div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-12 justify-center py-8">
          <div className="flex flex-col gap-2 mb-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle">Earlier this week</span>
          </div>
          {recentPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="group cursor-pointer border-b border-divider pb-8 last:border-0"
            >
              <Link to={`/post/${post.id}`}>
                <h2 className="text-2xl font-light group-hover:text-ink-muted transition-colors tracking-tight mb-3">
                  {post.title}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle">{post.category}</span>
                  <span className="text-[10px] text-ink-subtle opacity-50">•</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle">{post.readTime} read</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Grid of more posts */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12 py-24">
        <div className="flex items-baseline justify-between mb-16 px-4">
          <h2 className="text-3xl font-light tracking-tighter uppercase">The Archive</h2>
          <Link to="/blog" className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-subtle hover:text-ink transition-colors border-b border-divider pb-1">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
