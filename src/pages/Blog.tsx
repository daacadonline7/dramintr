import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'future-of-teleradiology',
    title: 'The Future of Teleradiology: How AI and Remote Diagnostics Are Transforming Healthcare',
    excerpt: 'Explore the revolutionary role of AI in radiology and how remote diagnostics are bridging the gap in global healthcare.',
    content: `The landscape of medical imaging is shifting beneath our feet. As we look toward the next decade (2025–2035), teleradiology is no longer just a convenience—it is becoming the backbone of global diagnostic services. 

Artificial Intelligence (AI) is at the forefront of this transformation. Rather than replacing radiologists, AI is acting as a powerful co-pilot, triaging critical cases and identifying subtle patterns in scans that might elude the human eye. This is particularly vital for rural and underserved areas, where access to sub-specialist radiologists is often non-existent. By leveraging remote diagnostics, a patient in a remote village can receive the same level of expertise as someone in a major metropolitan hospital.

However, this future is not without its hurdles. Ethical concerns regarding data ownership and the "black box" nature of some AI algorithms remain hot topics of debate. As we move forward, the focus will be on creating transparent, secure, and highly efficient workflows that prioritize patient outcomes above all else.`,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'April 20, 2026',
    author: 'Dr. Hassan Warsame'
  },
  {
    id: 'global-healthcare-access',
    title: 'Bridging the Gap: How Teleradiology Improves Global Healthcare Access',
    excerpt: 'Discover how teleradiology is providing cost-efficient diagnostic solutions to developing countries and improving patient outcomes.',
    content: `In many parts of the developing world, the ratio of radiologists to the population is staggering. Teleradiology is bridging this gap by allowing images to be transmitted across borders for expert interpretation. 

This model is not only about access but also about cost efficiency. By outsourcing interpretations to centralized hubs of expertise, hospitals can reduce overhead costs while maintaining a 24/7 service. Real-world case studies have shown that implementing teleradiology in regional clinics leads to significantly faster treatment times for conditions like tuberculosis and trauma, directly impacting and improving patient survival rates globally.`,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'April 15, 2026',
    author: 'Dr. Amina Ali'
  },
  {
    id: 'speed-emergency-care',
    title: 'The Role of Teleradiology in Emergency and Critical Care',
    excerpt: 'Time is brain and heart. Learn how teleradiology provides 24/7 coverage for stroke, trauma, and ICU cases.',
    content: `In emergency medicine, every second counts. Teleradiology has revolutionized the "nighthawk" service, providing 24/7 coverage for hospitals that may not have staff radiologists on-site during late hours. 

For stroke and trauma cases, a rapid diagnosis can mean the difference between recovery and permanent disability. Teleradiology workflows allow for "stat" reads, where a specialist can interpret a CT scan within minutes of it being performed. This seamless integration into the ICU and emergency department ensures that critical care teams have the information they need exactly when they need it.`,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'April 10, 2026',
    author: 'Dr. Ahmed Mohamed'
  },
  {
    id: 'business-investment',
    title: 'Teleradiology as a Growing Investment Opportunity in Healthcare',
    excerpt: 'Analyzing market size, ROI potential, and the booming opportunities in emerging markets like Africa.',
    content: `The global teleradiology market is projected to grow at a double-digit CAGR over the next several years. For investors, this represents a unique opportunity at the intersection of technology and essential services. 

Business models are evolving from simple outsourcing to sophisticated SaaS platforms that integrate AI and advanced workflow management. The ROI potential is high, particularly in emerging markets like Africa, where the demand for quality diagnostics is skyrocketing but the local infrastructure is still catching up. Investing in teleradiology is not just a financial decision; it's an investment in the future of global health infrastructure.`,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'April 5, 2026',
    author: 'Dr. Hassan Warsame'
  },
  {
    id: 'data-security-compliance',
    title: 'Data Security and Patient Privacy in Teleradiology',
    excerpt: 'A deep dive into HIPAA/GDPR compliance and the technologies keeping patient data safe in the digital age.',
    content: `As medical data moves across the internet, security is paramount. Compliance with regulations like HIPAA in the US and GDPR in Europe is the baseline for any teleradiology service. 

Cybersecurity risks are real, but so are the technologies designed to combat them. Secure data transmission through end-to-end encryption and multi-factor authentication are standard best practices. For healthcare providers, choosing a teleradiology partner means auditing their security protocols to ensure that patient privacy is never compromised in the pursuit of efficiency.`,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'March 30, 2026',
    author: 'Dr. Amina Ali'
  },
  {
    id: 'ai-integration-accuracy',
    title: 'Artificial Intelligence in Teleradiology: Enhancing Accuracy and Efficiency',
    excerpt: 'How machine learning and AI-assisted diagnostics are collaborating with radiologists to save lives.',
    content: `AI is not a replacement for the radiologist; it is an enhancement. AI-assisted diagnostics are helping to reduce burnout by automating repetitive tasks and highlighting areas of concern in complex images. 

Machine learning models are becoming increasingly adept at identifying specific pathologies, from lung nodules to intracranial hemorrhages. The future of the field lies in the collaboration between human expertise and machine precision, ensuring that every patient receives the most accurate and efficient diagnosis possible.`,
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'March 25, 2026',
    author: 'Dr. Ahmed Mohamed'
  },
  {
    id: 'starting-teleradiology-service',
    title: 'How to Start a Teleradiology Business or Service: A Complete Guide',
    excerpt: 'A step-by-step plan covering technology, licensing, staffing, and cost estimation for new services.',
    content: `Starting a teleradiology service requires a careful blend of medical expertise and technical infrastructure. The first step is establishing a robust PACS (Picture Archiving and Communication System) and a secure RIS (Radiology Information System). 

Licensing and legal considerations are complex, especially when operating across state or national borders. Staffing requires not only board-certified radiologists but also a dedicated IT support team available 24/7. 

**Cost Estimation:**
- Initial Infrastructure (PACS/RIS): $50,000 - $150,000
- Licensing & Legal: $20,000 - $50,000
- Initial Staffing: $100,000+
- Monthly Operating Costs: $15,000 - $40,000

A successful startup plan focuses on niche sub-specialties and building strong relationships with regional hospitals.`,
    image: 'https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=800&h=600',
    date: 'March 15, 2026',
    author: 'Dr. Hassan Warsame'
  }
];

const Blog: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-[#f8faff] py-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-extrabold text-blue-950 mb-6">{t.blog.title}</h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            {t.blog.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogPosts.map((post, i) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: i * 0.1 
              }}
              className="bg-white rounded-[40px] overflow-hidden shadow-xl shadow-blue-100/50 border border-blue-50 hover:shadow-2xl hover:shadow-blue-200/60 transition-all group flex flex-col h-full"
            >
              <div className="aspect-video overflow-hidden relative shrink-0">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-6 left-6 bg-blue-600/90 backdrop-blur-md text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                  {t.blog.radiology}
                </div>
              </div>
              <div className="p-10 flex flex-col flex-1 space-y-6">
                <div className="flex items-center gap-6 text-gray-400 text-[11px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-blue-500" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-blue-500" />
                    {post.author}
                  </div>
                </div>
                <h3 className="text-2xl font-black text-blue-950 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <div className="pt-4">
                  <Link 
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-blue-50 text-blue-600 font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-blue-600 hover:text-white hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95 group/btn"
                  >
                    {t.blog.readMore}
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
