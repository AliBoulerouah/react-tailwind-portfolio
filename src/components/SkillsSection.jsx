import { useState } from "react";
import { cn } from "../lib/utils";

const skills = [
    { name: 'HTML/CSS', level: '95', category: 'Frontend' },
    { name: 'JavaScript', level: '90', category: 'Frontend' },
    { name: 'Vue.js', level: '70', category: 'Frontend' },
    { name: 'React', level: '50', category: 'Frontend' },

    { name: 'Java', level: '90', category: 'Backend' },
    { name: 'Spring Boot', level: '90', category: 'Backend' },
    { name: 'Hibernate', level: '80', category: 'Backend' },

    { name: 'MySQL', level: '95', category: 'Database' },
    { name: 'Oracle', level: '75', category: 'Database' },

    { name: 'Git/GitHub', level: '90', category: 'Tools' },
    { name: 'Docker', level: '40', category: 'Tools' },
    { name: 'VS Code', level: '80', category: 'Tools' },
];

const categories = ["all", "Frontend", "Backend", "Database", "Tools"];

export const SkillsSection = () => {

    const [activeCategory, setActiveCategory] = useState("all");
    const filteredSkills = activeCategory === "all" 
        ? skills 
        : skills.filter(skill => skill.category === activeCategory);
 
    return (
        <section id="skills" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    My <span className="text-primary">Skills</span>
                </h2>
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category, key) => (
                        <button 
                            key={key}
                            onClick={() => setActiveCategory(category)}
                            className={cn(" px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                                activeCategory === category 
                                    ? "bg-primary text-primary-foreground" 
                                    : "bg-secondary/70 text-foreground hover:bg-secondary"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredSkills.map((skill, key) => (
                        <div key={key} className="bg-card p-6 rounded-lg shadow-xs hover-card">
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-secondary/50 rounded-full h-2 overflow-hidden">
                                <div 
                                    className="bg-primary h-2 rounded-full origin-left animate-[grow_1,5s_ease-out]" 
                                    style={{ width: `${skill.level}%` }}
                                />
                            </div>
                            <div className="text-right mt-1">
                                <p className="text-sm text-muted-foreground">{skill.level}%</p>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}   