import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [
  { skill: 'React', value: 90 },
  { skill: 'Node.js', value: 80 },
  { skill: 'MongoDB', value: 75 },
  { skill: 'Tailwind', value: 85 },
  { skill: 'TypeScript', value: 82 },
  { skill: 'Next.js', value: 78 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="glass rounded-2xl p-8">
          <ResponsiveContainer width="100%" height={350}>
            <RadarChart data={data}>
              <PolarGrid stroke="hsl(240 10% 25%)" />
              <PolarAngleAxis 
                dataKey="skill" 
                tick={{ fill: 'hsl(0 0% 70%)', fontSize: 14 }} 
              />
              <Radar 
                dataKey="value" 
                stroke="hsl(245 100% 74%)" 
                fill="hsl(245 100% 74%)" 
                fillOpacity={0.4} 
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </section>
  );
}
