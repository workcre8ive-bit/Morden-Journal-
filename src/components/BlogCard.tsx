import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, ArrowUpRight } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

const BlogCard: React.FC<BlogCardProps> = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col"
    >
      <Link to={`/post/${post.id}`} className="block overflow-hidden relative">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          src={post.image}
          alt={post.title}
          className="aspect-[16/10] w-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
        />
      </Link>
      
      <div className="mt-8 flex flex-col flex-1">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-subtle bg-divider px-2 py-1">
            {post.category}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-subtle">
            {post.date}
          </span>
        </div>
        
        <Link to={`/post/${post.id}`} className="group-hover:text-ink-muted transition-colors">
          <h2 className="text-2xl font-light leading-tight mb-4 tracking-tighter">
            {post.title}
          </h2>
        </Link>
        
        <p className="text-ink-muted text-sm font-light leading-relaxed mb-8 flex-1 line-clamp-2">
          {post.excerpt}
        </p>
        
        <Link 
          to={`/post/${post.id}`}
          className="group flex items-center gap-4 text-[10px] font-bold tracking-[0.2em] uppercase"
        >
          Read Full Article
          <span className="w-10 h-[1px] bg-ink block group-hover:w-16 transition-all duration-300"></span>
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
