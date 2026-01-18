import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const radarData = [
  { skill: 'React', value: 95 },
  { skill: 'Node.js', value: 85 },
  { skill: 'JavaScript', value: 88 },
  { skill: 'MongoDB', value: 80 },
  { skill: 'Next.js', value: 82 },
  { skill: 'Tailwind', value: 92 },
];

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 82 },
      { name: 'JavaScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 82 },
      { name: 'MongoDB', level: 80 },
      //{ name: 'PostgreSQL', level: 75 },
      //{ name: 'GraphQL', level: 70 },
    ],
  },
  {
    title: 'Tools & Others',
    skills: [
      { name: 'Git', level: 96 },
      //{ name: 'Docker', level: 72 },
      { name: 'Firebase', level: 86 },
      { name: 'Figma', level: 75 },
      //{ name: 'Linux', level: 78 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-[150px]" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* <span className="text-accent font-mono text-sm tracking-wider">WHAT I KNOW</span> */}
          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Radar chart */}
          <motion.div
            className="glass-strong rounded-3xl p-6 md:p-8"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-6 text-center">Core Competencies</h3>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(240 10% 20%)" />
                <PolarAngleAxis 
                  dataKey="skill" 
                  tick={{ fill: 'hsl(0 0% 65%)', fontSize: 13, fontWeight: 500 }} 
                />
                <Radar 
                  dataKey="value" 
                  stroke="hsl(250 100% 70%)" 
                  fill="url(#radarGradient)" 
                  fillOpacity={0.5} 
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="hsl(250 100% 70%)" />
                    <stop offset="100%" stopColor="hsl(180 100% 50%)" />
                  </linearGradient>
                </defs>
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
          
          {/* Skill bars */}
          <div className="space-y-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                className="glass rounded-2xl p-6"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
              >
                <h3 className="text-xl font-semibold mb-4 text-primary">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <div className="flex justify-between mb-1">
                        <span className="text-base">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-neon-cyan"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.05, ease: "easeOut" }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
