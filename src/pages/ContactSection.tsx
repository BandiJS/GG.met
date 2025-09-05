import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Instagram } from "lucide-react";

const Contact = () => {
  const { translate, isTranslating, isTranslated } = useTranslation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleTranslate = async () => {
    try {
      await translate();
      toast({
        title: isTranslated ? "Translation Reset" : "Translation Complete",
        description: isTranslated 
          ? "Page content has been restored to English."
          : "Page content has been translated to Arabic.",
      });
    } catch (error) {
      toast({
        title: "Translation Failed",
        description: "Unable to translate the page. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen relative textured-bg">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/2291e679-4d89-4e4a-93b8-06683e063d89.png')`
        }}
      />
      
      {/* Enhanced Dark Overlay with Mist Effect */}
      <div className="absolute inset-0 z-10 bg-hero-overlay" />
      <div className="absolute inset-0 z-10 mist-drift" />
      
      {/* Navigation */}
      <Navigation onTranslate={handleTranslate} isTranslating={isTranslating} isTranslated={isTranslated} />
      
      {/* Content */}
      <div className="relative z-20 pt-20">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="rune-glow mb-8">
                <h1 className="text-6xl md:text-7xl font-bold text-primary-foreground mb-4 tracking-tight">
                  CONTACT
                </h1>
                <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
                Reach out through the shadows and share your thoughts about The Other Side. Whether you seek answers or wish to share your own tales, we are here to listen.
              </p>
            </div>
            
            {/* Contact Content */}
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="stone-panel">
                <h2 className="text-3xl font-bold text-primary-foreground mb-6 font-['Cinzel']">
                  Send a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary-foreground/80 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg text-primary-foreground placeholder-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary-foreground/80 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg text-primary-foreground placeholder-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-primary-foreground/80 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-card/50 border border-border rounded-lg text-primary-foreground placeholder-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-300"
                      placeholder="Subject of your message"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary-foreground/80 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-glass-bg/50 border border-glass-border rounded-lg text-primary-foreground placeholder-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                      placeholder="Your message..."
                    />
                  </div>
                  
                  <button type="submit" className="gothic-button w-full flex items-center justify-center">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="stone-panel">
                  <h2 className="text-3xl font-bold text-primary-foreground mb-6 font-['Cinzel']">
                    Get in Touch
                  </h2>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8 text-lg">
                    Whether you seek answers to the mysteries of The Other Side or wish to share your own tales from the shadows, we are here to listen and respond through the ancient channels of communication.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-primary-foreground">Email</h3>
                        <p className="text-primary-foreground/60">fakiryahya78@gmail.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-primary-foreground">Phone</h3>
                        <p className="text-primary-foreground/60">+212 684 933 054</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Instagram className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-primary-foreground text-white">Instagram</h3>
                        <p className="text-primary-foreground/60 text-white"><a href="https://www.instagram.com/_snowyy_7?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==">_snowyy_7</a><br /></p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="gothic-card p-8">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-4 font-['Cinzel']">
                    Response Time
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed text-lg">
                    Messages sent through the shadows typically receive a response within 24-48 hours. For urgent matters that require immediate attention, the darkness responds more swiftly through the ancient channels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;