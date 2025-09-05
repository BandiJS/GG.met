import Navigation from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useTranslation } from "@/contexts/TranslationContext";
import { useToast } from "@/hooks/use-toast";

const characters = [
  {
    name: "The Wanderer",
    role: "The Nameless One",
    description: "A solitary figure who walks the shadowed paths between worlds, carrying the weight of forgotten memories and the burden of destiny. His journey through the other side is both a curse and a calling, as he seeks answers to questions that may never be answered.",
    image: "/Image/Characters/TheWanderer.jpg",
  },
  {
    name: "Lady Seraphine",
    role: "Guardian of the Black Castle",
    description: "The enigmatic keeper of ancient secrets, her presence commands both reverence and fear. Within the towering walls of the Black Castle, she guards mysteries that could reshape reality itself, her eyes holding the wisdom of ages past.",
    image: "/lovable-uploads/819db236-7c8c-4c82-8148-c3d2476ca5e3.png",
  },
  {
    name: "Thorn of the Wilds",
    role: "Forest Sentinel",
    description: "A mysterious guardian who defends the enchanted woods from those who would disturb its ancient peace. His connection to the natural world runs deeper than blood, and his wrath is as swift as the wind through the trees.",
    image: "/lovable-uploads/e5308cdf-d60c-41fc-93f6-19f666eb5953.png",
  },
];

const Characters = () => {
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
                  CHARACTERS OF THE OTHER SIDE
                </h1>
                <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-accent to-transparent opacity-60"></div>
              </div>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
                Meet the legendary figures who shape the fate of The Other Side. Each character holds a story, a secret, and a destiny intertwined with the ancient mysteries of this realm.
              </p>
            </div>
            
            {/* Characters List */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {characters.map((char, idx) => (
                <div key={idx} className="gothic-card p-6 hover:shadow-glow transition-all duration-300 group">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative">
                      <Avatar className="h-32 w-32 border-2 border-accent/30 group-hover:border-accent/60 transition-colors duration-300">
                        <AvatarImage src={char.image} alt={char.name} className="object-cover" />
                        <AvatarFallback className="text-2xl font-bold font-['Cinzel']">{char.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute -top-2 -right-2 w-6 h-6 border border-accent/40 rotate-45 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-primary-foreground group-hover:text-accent transition-colors duration-300 font-['Cinzel']">
                        {char.name}
                      </h3>
                      <p className="text-accent/80 font-medium italic text-sm">
                        {char.role}
                      </p>
                      <p className="text-primary-foreground/80 leading-relaxed text-sm">
                        {char.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Characters;
