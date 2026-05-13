import { motion } from 'motion/react';
import { Eye, Heart, Zap, Award } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <Eye size={24} />, title: "Vision", desc: "We believe in a digital future that is human-centric and thoughtfully designed." },
    { icon: <Heart size={24} />, title: "Quality", desc: "Substance over speed. We prioritize depth and accuracy in every story we tell." },
    { icon: <Zap size={24} />, title: "Curation", desc: "Curation is an art. We filter the noise to bring you only what truly matters." },
    { icon: <Award size={24} />, title: "Craft", desc: "Every word and pixel is crafted with an obsession for detail and simplicity." }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-24 pb-32 border-b border-gray-100 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-serif font-bold tracking-tight mb-8"
          >
            We tell stories that <span className="italic text-gray-400">last</span>.
          </motion.h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Modern Journal was founded on a simple premise: in a world of endless noise, depth is the new luxury. 
            We explore the boundaries of design and human experience.
          </p>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
          <span className="text-[20rem] font-serif font-bold">JOURNAL</span>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((v, i) => (
              <motion.div 
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="mb-6 p-4 bg-gray-50 rounded-2xl text-black">
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Story */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-[3rem] grayscale-[0.5] hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </div>
            <div className="flex-1 max-w-xl">
              <h2 className="text-4xl font-serif font-bold mb-8">Our Journey</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Started in 2022 as a small newsletter between friends, Modern Journal grew into a leading platform for creative professionals and design enthusiasts.
                </p>
                <p>
                  We are a remote-first team of architects, writers, and designers scattered across three continents, united by a love for minimal aesthetics and meaningful discourse.
                </p>
                <p>
                  Today, we reach over 200,000 monthly readers who share our passion for intentionality in everything from the apps they use to the homes they build.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
