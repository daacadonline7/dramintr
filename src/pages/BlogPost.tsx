import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft, Share2, MessageCircle } from 'lucide-react';
import { blogPosts } from './Blog';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8faff]">
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold text-blue-900">Post Not Found</h2>
          <Link to="/blog" className="text-blue-600 font-bold hover:underline flex items-center gap-2 justify-center">
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8faff] py-24">
      <div className="max-w-4xl mx-auto px-8">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all mb-12"
        >
          <ArrowLeft size={20} />
          Back to Blog
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[60px] overflow-hidden shadow-2xl shadow-blue-100/50 border border-blue-50"
        >
          <div className="h-[500px] overflow-hidden relative">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-transparent"></div>
            <div className="absolute bottom-12 left-12 right-12">
              <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">{post.title}</h1>
              <div className="flex items-center gap-8 text-blue-50 text-lg font-medium">
                <div className="flex items-center gap-2">
                  <Calendar size={20} />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User size={20} />
                  {post.author}
                </div>
              </div>
            </div>
          </div>

          <div className="p-16 space-y-10">
            <div className="flex items-center justify-between py-8 border-y border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-blue-900">{post.author}</p>
                  <p className="text-sm text-gray-400">Radiologist at Dramin</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  <Share2 size={20} />
                </button>
                <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                  <MessageCircle size={20} />
                </button>
              </div>
            </div>

            <div className="prose prose-xl prose-blue max-w-none text-gray-600 leading-relaxed">
              <p className="text-2xl font-medium text-blue-900 mb-8 italic border-l-4 border-blue-600 pl-8 py-2 bg-blue-50/50 rounded-r-2xl">
                {post.excerpt}
              </p>
              <div className="whitespace-pre-wrap space-y-6">
                {post.content.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
              
              <div className="mt-12 pt-12 border-t border-gray-100">
                <h3 className="text-3xl font-bold text-blue-900 mb-6">Key Takeaways</h3>
                <ul className="list-disc pl-8 space-y-4 mb-8">
                  <li>Teleradiology is bridging the gap in global healthcare access.</li>
                  <li>AI and machine learning are enhancing diagnostic accuracy and efficiency.</li>
                  <li>Secure data transmission and compliance are non-negotiable for patient privacy.</li>
                  <li>24/7 coverage ensures critical care is available whenever it's needed.</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPost;
