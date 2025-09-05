import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import TranslationButton from "./TranslationButton";

interface NavigationProps {
  onTranslate?: () => void;
  isTranslating?: boolean;
  isTranslated?: boolean;
}

const Navigation = ({ onTranslate, isTranslating = false, isTranslated = false }: NavigationProps) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { path: "/", label: "Home" },
    { path: "/book", label: "Book" },
    { path: "/characters", label: "Characters" },
    { path: "/maps", label: "Maps" },
    { path: "/ContactSection", label: "Contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-glass-bg backdrop-blur-md border-b border-glass-border shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with Gothic Styling */}
          <Link 
            to="/" 
            className="text-3xl font-bold text-primary-foreground transition-all duration-300 hover:text-accent font-['Cinzel_Decorative'] tracking-wider" 
            onClick={closeMenu}
          >
            <span className="rune-glow">TOS</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navigationItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button 
                  variant={location.pathname === item.path ? "default" : "ghost"}
                  className={`text-foreground text-white font-medium transition-all duration-300 ${
                    location.pathname === item.path 
                      ? 'bg-accent/20 border border-accent/50 shadow-glow' 
                      : 'hover:bg-accent/10 hover:border-accent/30 border border-transparent'
                  }`}
                >
                  {item.label}
                </Button>
              </Link>
            ))}
            
            {onTranslate && (
              <div className="relative">
                <TranslationButton 
                  onTranslate={onTranslate} 
                  isTranslating={isTranslating}
                  isTranslated={isTranslated}
                />
              </div>
            )}
          </div>

          {/* Mobile: Burger menu and translation button side by side */}
          <div className="md:hidden flex items-center gap-2">
            {/* Translation Button always visible on mobile */}
            {onTranslate && (
              <TranslationButton 
                onTranslate={onTranslate} 
                isTranslating={isTranslating}
                isTranslated={isTranslated}
              />
            )}
            {/* Burger Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-glass-bg backdrop-blur-md border-glass-border">
                <SheetHeader>
                  <SheetTitle className="text-left text-white font-['Cinzel'] text-xl">Navigation</SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col space-y-2">
                  {navigationItems.map((item) => (
                    <Link key={item.path} to={item.path} onClick={closeMenu}>
                      <Button 
                        variant={location.pathname === item.path ? "default" : "ghost"}
                        className={`w-full justify-start text-white text-lg py-4 h-auto font-medium transition-all duration-300 ${
                          location.pathname === item.path 
                            ? 'bg-accent/20 border border-accent/50 shadow-glow' 
                            : 'hover:bg-accent/10 hover:border-accent/30 border border-transparent'
                        }`}
                      >
                        {item.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;