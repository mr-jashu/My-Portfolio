import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable code",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Analytical thinking and creative solutions",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description: "Quick to adapt to new technologies",
  },
  {
    icon: Users,
    title: "Team Player",
    description: "Collaborative and communicative",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-mono text-sm tracking-wider uppercase">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Passionate Developer & Lifelong Learner
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Profile Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-2xl animate-glow-pulse" />
                <img
                  src={profilePhoto}
                  alt="P. Jaswanth"
                  className="relative w-56 h-72 md:w-64 md:h-80 rounded-2xl object-cover border-4 border-primary/30 shadow-2xl shadow-primary/10"
                />
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  I'm <span className="text-foreground font-semibold">P. Jaswanth</span>, 
                  a passionate Computer Science student currently in my 3rd year at 
                  <span className="text-primary"> RGUKT IIIT Srikakulam</span>.
                </p>
                <p className="leading-relaxed">
                  My journey in tech began with curiosity about how software works, 
                  and has evolved into a deep passion for building impactful applications. 
                  I love exploring new technologies, solving complex problems, and creating 
                  solutions that make a difference.
                </p>
                <p className="leading-relaxed">
                  When I'm not coding, you can find me exploring open-source projects, 
                  participating in hackathons, or learning about the latest trends in 
                  software development.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {["React", "Python", "JavaScript", "Node.js", "SQL"].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="p-6 card-gradient rounded-xl border border-border hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
