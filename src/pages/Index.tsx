import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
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
      {/* Background Image with Enhanced Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/e5308cdf-d60c-41fc-93f6-19f666eb5953.png')`
        }}
      />
      
      {/* Enhanced Dark Overlay with Mist Effect */}
      <div className="absolute inset-0 z-10 bg-hero-overlay" />
      <div className="absolute inset-0 z-10 mist-drift" />
      
      {/* Navigation */}
      <Navigation onTranslate={handleTranslate} isTranslating={isTranslating} isTranslated={isTranslated} />
      
      {/* Main Content */}
      <main>
        {/* Hero Content */}
        <div className="relative z-20 min-h-screen flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto">
              {/* Main Title with Rune Glow Effect */}
              <div className="rune-glow mb-8">
                <h1 className="text-6xl md:text-8xl font-bold text-primary-foreground mb-4 tracking-tight torch-flicker">
                  THE OTHER SIDE
                </h1>
                <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              
              {/* Subtitle with Enhanced Styling */}
              <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Enter a realm where shadows dance with ancient magic, and every step leads deeper into the mysteries of the unknown.
              </p>
              
              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <a 
                  href="/book" 
                  className="gothic-button text-lg px-8 py-4 min-w-[200px]"
                >
                  Enter the Other Side
                </a>
                <a 
                  href="/characters" 
                  className="px-6 py-3 text-primary-foreground/80 hover:text-primary-foreground border border-accent/50 hover:border-accent rounded-lg text-lg font-medium transition-all duration-300 hover:bg-accent/10"
                >
                  Meet the Characters
                </a>
              </div>
              
              {/* Decorative Elements */}
              <div className="mt-16 flex justify-center space-x-8 opacity-40">
                <div className="w-8 h-8 border border-accent/30 rotate-45"></div>
                <div className="w-6 h-6 border border-accent/20 rotate-45"></div>
                <div className="w-4 h-4 border border-accent/10 rotate-45"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
