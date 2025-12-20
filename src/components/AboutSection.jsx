import { Briefcase, Code, User } from "lucide-react"
import { cn } from "../lib/utils"

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Passionate Website and software developer</h3>
            <p className="text-muted-foreground text-justify">
              With over 5 years of experience in software and web development, 
              I specialize in building scalable backend systems with Java and Spring, and creating responsive, 
              performant web applications with modern frontend technologies like Vue.js and React
            </p>
            <p className="text-muted-foreground text-justify">
              I enjoy solving complex problems with clean, elegant code, 
              and I'm always exploring new technologies to stay current in a fast-evolving field.
            </p>
            <div>
              <a href="#contact" className="cosmic-button">
                Get in Touch
              </a>
              <a 
                href="" 
                className={cn("px-6 py-2 rounded-full border border-primary text-primary",
                  "hover:bg-primary/10 transition-colors duration-300"
                )}
              >
                download resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                 <Code className="h-6 w-6 text-primary"/>
                </div>
                <div>
                  <h4 className="font-semibold text-lg ">Web Development</h4>
                  <p className="text-muted-foreground">
                    Creating responsive websites and web applications with Java, Spring, Vue.js, and React.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                 <User className="h-6 w-6 text-primary"/>
                </div>
                <div>
                  <h4 className="font-semibold text-lg ">Software Engineering</h4>
                  <p className="text-muted-foreground">
                    Building scalable backend systems, optimizing performance, and managing full-stack projects with Agile methodologies.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                 <Briefcase className="h-6 w-6 text-primary"/>
                </div>
                <div>
                  <h4 className="font-semibold text-lg ">System Design & Collaboration</h4>
                  <p className="text-muted-foreground">
                    Designing robust system architectures and collaborating with cross-functional teams to deliver user-focused solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}