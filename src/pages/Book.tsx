import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Book = () => {
  const { translate, isTranslating, isTranslated } = useTranslation();
  const { toast } = useToast();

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

  return (
    <div className="min-h-screen relative textured-bg">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/819db236-7c8c-4c82-8148-c3d2476ca5e3.png')`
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
                  THE NOVEL
                </h1>
                <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
                Enter the realm of dark fantasy where ancient mysteries unfold and every page reveals deeper secrets of the other side.
              </p>
            </div>
            
            {/* Book Details */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Book Cover Placeholder */}
              <div className="relative">
                <div className="gothic-card p-8">
                  <div className="aspect-[3/4] bg-gradient-dark rounded-lg flex items-center justify-center relative overflow-hidden">
                    <div className="text-center text-primary-foreground z-10">
                      <div className="w-20 h-20 mx-auto mb-4 opacity-60 torch-flicker">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 2C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2H6ZM13 3.5L18.5 9H13V3.5Z"/>
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold font-['Cinzel']">THE OTHER SIDE</h3>
                      <p className="text-sm opacity-75 mt-2">A Dark Fantasy Novel</p>
                    </div>
                    {/* Decorative corner elements */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-accent/30"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-accent/30"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-accent/30"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-accent/30"></div>
                  </div>
                </div>
              </div>
              
              {/* Book Information */}
              <div className="space-y-8">
                <div className="stone-panel">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-4 font-['Cinzel']">About This Novel</h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-6 text-lg">
                    The crossing has begun, and the Black Castle looms on the horizon... mysterious as an inescapable fate. 
                    Journey through a realm where shadows hold ancient secrets and every step leads deeper into the unknown.
                  </p>
                  <div className="space-y-4 text-primary-foreground/90">
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Pages:</span>
                      <span className="font-semibold text-accent">342</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Genre:</span>
                      <span className="font-semibold text-accent">Dark Fantasy</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Publication:</span>
                      <span className="font-semibold text-accent">2025</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium">Status:</span>
                      <span className="font-semibold text-accent">Available Now</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="/chapter/1" className="gothic-button flex-1 text-center">
                    Read Now
                  </a>
                  <a
                    href="https://drive.google.com/uc?export=download&id=1pS5YG3mtQi5aHwSm3dUVhiodW6czedFH"
                    className="flex-1 px-6 py-3 text-primary-foreground/80 hover:text-primary-foreground border border-accent/50 hover:border-accent rounded-lg text-lg font-medium transition-all duration-300 hover:bg-accent/10 text-center"
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download PDF
                  </a>
                </div>
              </div>
            </div>
            
            {/* Chapters Preview */}
            <div className="mt-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-primary-foreground mb-4 font-['Cinzel']">
                  Chapters
                </h2>
                <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <div className="grid gap-6">
                {[
                  { title: "The Crossing", description: "The journey begins as shadows gather and the path to the other side reveals itself..." },
                  { title: "The Black Castle", description: "Coming soon... Where ancient mysteries await behind towering walls of stone." },
                ].map((chapter, index) => (
                  <Link key={index} to={`/chapter/${index + 1}`}>
                    <div className="gothic-card p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-primary-foreground group-hover:text-accent transition-colors duration-300 font-['Cinzel']">
                            Chapter {index + 1}: {chapter.title}
                          </h3>
                          <p className="text-primary-foreground/70 mt-2 leading-relaxed">
                            {chapter.description}
                          </p>
                        </div>
                        <div className="text-primary-foreground/40 group-hover:text-accent transition-colors duration-300 ml-4">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Book;