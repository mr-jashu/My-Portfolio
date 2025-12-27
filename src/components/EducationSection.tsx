import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "RGUKT IIIT Srikakulam",
    location: "Srikakulam, Andhra Pradesh",
    period: "2022 - Present",
    description:
      "Currently in 3rd year, focusing on software development, data structures, algorithms, and modern web technologies.",
    highlights: [
      "Active member of coding clubs",
      "Participated in various hackathons",
      "Maintaining good academic performance",
    ],
    current: true,
  },
  {
    degree: "Pre-University Course (PUC)",
    institution: "RGUKT IIIT Srikakulam",
    location: "Srikakulam, Andhra Pradesh",
    period: "2020 - 2022",
    description:
      "Completed pre-university education with focus on Mathematics, Physics, and Chemistry.",
    highlights: [
      "Strong foundation in mathematics",
      "Developed interest in programming",
    ],
    current: false,
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              Education
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Academic Journey
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative mb-12 pl-20 md:pl-0 ${
                  index % 2 === 0
                    ? "md:pr-[50%] md:text-right"
                    : "md:pl-[50%] md:text-left"
                }`}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-6 top-2 w-5 h-5 rounded-full border-4 border-background md:left-1/2 md:-translate-x-1/2 ${
                    edu.current ? "bg-primary" : "bg-muted-foreground"
                  }`}
                />

                {/* Content Card */}
                <div
                  className={`p-6 card-gradient rounded-xl border border-border ${
                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                  }`}
                >
                  {edu.current && (
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-mono rounded-full mb-3">
                      Current
                    </span>
                  )}
                  
                  <div className="flex items-center gap-2 mb-2 justify-start md:justify-inherit">
                    <GraduationCap className="text-primary" size={20} />
                    <h3 className="font-semibold text-lg">{edu.degree}</h3>
                  </div>
                  
                  <p className="text-primary font-medium mb-2">
                    {edu.institution}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {edu.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {edu.period}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {edu.description}
                  </p>
                  
                  <ul className="space-y-1">
                    {edu.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
