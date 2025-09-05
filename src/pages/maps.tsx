import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";

const Maps = () => {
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
                  MAPS OF THE OTHER SIDE
                </h1>
                <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
                Explore the mysterious lands, kingdoms, and hidden realms of The Other Side. Navigate through ancient territories and discover the secrets each map holds within its weathered parchment.
              </p>
            </div>
            {/* Maps Gallery */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Map Image */}
              <div className="relative">
                <div className="gothic-card p-8">
                  <div className="aspect-[3/4] bg-gradient-dark rounded-lg flex items-center justify-center relative overflow-hidden">
                    <img 
                      src="/Image/Maps/BeyondtheValley.jpg" 
                      alt="Map of The Other Side" 
                      className="rounded-lg object-cover w-full h-full" 
                    />
                    {/* Parchment overlay effect */}
                    <div className="absolute inset-0 parchment opacity-20 pointer-events-none"></div>
                    {/* Decorative corner elements */}
                    <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-accent/30"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-accent/30"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-accent/30"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-accent/30"></div>
                  </div>
                </div>
              </div>
              
              {/* Map Information */}
              <div className="space-y-8">
                <div className="stone-panel">
                  <h3 className="text-2xl font-bold text-primary-foreground mb-4 font-['Cinzel']">About These Maps</h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-6 text-lg">
                    Each map reveals a different aspect of The Other Side, from the haunted Black Castle to the enchanted forests and forgotten ruins. Use these ancient cartographic treasures to guide your journey and uncover the hidden lore that lies within each weathered line.
                  </p>
                  <div className="space-y-4 text-primary-foreground/90">
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Maps Available:</span>
                      <span className="font-semibold text-accent">1</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Regions:</span>
                      <span className="font-semibold text-accent">Beyond the Valley</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-accent/20">
                      <span className="font-medium">Last Updated:</span>
                      <span className="font-semibold text-accent">2025</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="font-medium">Status:</span>
                      <span className="font-semibold text-accent">Explorable</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                {/* <Button variant="glass" className="flex-1" asChild>
  <a href="#">View Full Map</a>
                </Button>
                  <Button variant="glass" className="flex-1">
                    Download
                  </Button> */}
                </div>
              </div>
            </div>
            {/* Regions Preview */}
            <div className="mt-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-primary-foreground mb-4 font-['Cinzel']">
                  Places of Power
                </h2>
                <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <div className="grid gap-6">
                {[
                  { 
                    title: "The Black Castle", 
                    description: "The Black Castle appeared on the horizon during the storm, illuminated by thunder for a moment before disappearing again into the darkness. No one approached it, and no one knows what ancient secrets it hides within its towering walls of obsidian stone." 
                  },
                  { 
                    title: "The Enchanted Forest", 
                    description: "A realm where the trees whisper secrets of old and the shadows dance with ethereal light. Those who enter must be wary, for the forest has a will of its own and does not welcome intruders lightly." 
                  },
                  { 
                    title: "The Forgotten Ruins", 
                    description: "Ancient stones that once held great power now lie scattered across the landscape, their purpose lost to time. Yet some say the ruins still pulse with residual magic, waiting for the right moment to awaken." 
                  },
                ].map((region, index) => (
                  <div key={index} className="gothic-card p-6 hover:shadow-glow transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-primary-foreground group-hover:text-accent transition-colors duration-300 font-['Cinzel']">
                          {region.title}
                        </h3>
                        <p className="text-primary-foreground/70 mt-2 leading-relaxed">
                          {region.description}
                        </p>
                      </div>
                      <div className="text-primary-foreground/40 group-hover:text-accent transition-colors duration-300 ml-4">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maps;
