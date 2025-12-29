import { Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter } from "lucide-react"
import { cn } from "../lib/utils"
import { useState } from "react"

export const ContactSection = () => {

    const [isSending, setIsSending] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSending(true);
        setTimeout(() => {
            alert("Message sent successfully!");
            setIsSending(false);
        }, 2000);
    }
    return (
        <section id="contact" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center">
                    Get in <span className="text-primary">Touch</span>
                </h2>
                <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
                    Have a project in mind or want to collaborate? Feel free to reach out. 
                    I'm always open to discuss new opportunities.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
                        <div className="space-y-6 justify-center"> 
                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Mail className="h-6 w-6 text-primary" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium">Email</h4>
                                    <a 
                                        href="mailto:ali.boulerouah@outlook.com" 
                                        className="text-muted-foreground hover:text-primary transition-colors">
                                        ali.boulerouah@outlook.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Phone className="h-6 w-6 text-primary" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-medium">Phone</h4>
                                    <a 
                                        href="tel:+86132608585" 
                                        className="text-muted-foreground hover:text-primary transition-colors">
                                        (+86)13260858513
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <MapPin className="h-6 w-6 text-primary" size={24} /> 
                                </div>
                                <div>
                                    <h4 className="font-medium">Address</h4>
                                    <a 
                                        className="text-muted-foreground hover:text-primary transition-colors">
                                        ShangHai, China
                                    </a>
                                </div>
                            </div>

                        </div>

                        <div className="pt-8">
                            <h4 className="font-medium mb-4">Follow Me</h4>
                            <div className="flex space-x-4 justify-center">
                                <a 
                                    href="https://www.linkedin.com/in/ali-boulerouah-83b35a139"
                                    target="_blank"
                                >
                                    <Linkedin size={24} />
                                </a>
                                <a 
                                    href=""
                                    target="_blank"
                                >
                                    <Twitter size={24} />
                                </a>
                                <a 
                                    href=""
                                    target="_blank"
                                >
                                    <Instagram size={24} />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                        <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

                        <form className="space-y-6">
                            <div>
                                <label 
                                    htmlFor="name"
                                    className="block text-sm font-medium mb-2" 
                                >
                                    Your name
                                </label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name"
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>
                            <div>
                                <label 
                                    htmlFor="email"
                                    className="block text-sm font-medium mb-2" 
                                >
                                    Your email
                                </label>
                                <input 
                                    type="email" 
                                    id="email"
                                    name="email"
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                            <div>
                                <label 
                                    htmlFor="message"
                                    className="block text-sm font-medium mb-2" 
                                >
                                    Your message
                                </label>
                                <textarea 
                                    id="message"
                                    name="message"
                                    className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                                    placeholder="Hello I'd like to talk about..."
                                    required
                                />
                            </div>
                            <button 
                                type="submit"
                                disabled={isSending}
                                className={cn(
                                    "cosmic-button w-full flex items-center justify-center",
                                    ""
                                )}
                            >
                                {isSending ? "Sending..." : "Send Message"}
                                <Send size={16} />
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    )
}