import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
    {
        id: 1,
        title: "Software Developer @ Eurofins", 
        description: "Developed scalable Java applications to streamline business processes and optimize performance in high-traffic environments. Collaborated in cross-functional Agile teams to deliver full-stack solutions. Conducted code reviews and implemented best practices to ensure robustness and maintainability.", 
        image: "public/images/eurofins.png",
        tags: ["Java", "Spring Framework", "Vue.js", "JavaScript", "MySQL", "System Design", "Git", "Agile"], 
        demoUrl: "#",
        githubUrl: "#"
    },
    {
        id: 2,
        title: "Freelance Web Developer @ RG.Experience", 
        description: "Built responsive, mobile-first website versions to enhance client engagement across devices. Worked directly with clients to deliver tailored solutions with a focus on code quality.", 
        image: "public/images/rgexperince.png",
        tags: ["jQuery", "Responsive Design", "Frontend", "Debugging"], 
        demoUrl: "#",
        githubUrl: "#"
    },
    {
        id: 3,
        title: "Microsoft Technical Support Engineer @ Wicresoft", 
        description: "Provided technical support for Microsoft software, resolving complex issues and documenting solutions. Acted as liaison between users and development teams for bug escalation.", 
        image: "public/images/wicresoft.png",
        tags: ["Technical Support", "Troubleshooting", "Documentation", "Customer Service"], 
        demoUrl: "#",
        githubUrl: "#"
    }
];

export const ProjectSection = () => { 
    return (
        <section id="projects" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> 
                    Experiences |<span className="text-primary"> Projects</span>
                </h2>
                <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
                    Here are some of the professional experiences and technical projects where I've applied my skills as a software developer, delivering practical results and solutions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div 
                            key={project.id} 
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
                        >
                            <div className="h-40 overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag,key) => (
                                        <span key={key} className="px-2 py-1 text-xs border font-medium rounded-full bg-secondary text-secondary-foreground">{tag}</span>
                                    ))}
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 text-justify">{project.description}</p>
                                <div className="flex justify-between items-center">
                                    <div className="flex space-x-3">
                                        <a 
                                            href={project.demoUrl} 
                                            target="_blank" 
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                        <a 
                                            href={project.githubUrl}
                                            target="_blank" 
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <a 
                        href="https://github.com/AliBoulerouah"
                        target="_blank" 
                        className="cosmic-button w-fit flex items-center mx-auto gap-2">
                        Check my Github <ArrowRight size={16} />
                    </a>

                </div>
            </div>
        </section>
    );
}