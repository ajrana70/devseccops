import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { NavigationMenu } from "./NavigationMenu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const servicesItems = [
    { title: "Cloud Migration", href: "#services", description: "Seamless transition to Azure, AWS, and GCP" },
    { title: "DevOps & CI/CD", href: "#services", description: "Automated deployment pipelines and workflows" },
    { title: "Security Services", href: "#services", description: "Comprehensive security audits and compliance" },
    { title: "SRE Solutions", href: "#services", description: "Site reliability and performance optimization" },
  ];

  const featuresItems = [
    { title: "Performance Monitoring", href: "#features", description: "Real-time infrastructure monitoring" },
    { title: "Auto Scaling", href: "#features", description: "Dynamic resource allocation and scaling" },
    { title: "Security Compliance", href: "#features", description: "Industry-standard security frameworks" },
    { title: "24/7 Support", href: "#features", description: "Round-the-clock technical assistance" },
  ];

  const aboutItems = [
    { title: "Our Team", href: "#about", description: "Meet our expert DevSecOps professionals" },
    { title: "Certifications", href: "#about", description: "Industry certifications and partnerships" },
    { title: "Case Studies", href: "#about", description: "Success stories and client testimonials" },
    { title: "Company Vision", href: "#about", description: "Our mission and values" },
  ];

  const contactItems = [
    { title: "Get Quote", href: "#contact", description: "Request a personalized solution quote" },
    { title: "Schedule Demo", href: "#contact", description: "Book a live demonstration" },
    { title: "Support", href: "#contact", description: "Technical support and assistance" },
    { title: "Partnership", href: "#contact", description: "Explore partnership opportunities" },
  ];

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://devseccops.ai/wp-content/uploads/2024/09/Asset_14-1-removebg-preview-2-1-1-300x90.webp" 
              alt="DevSecOps.ai" 
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">Home</a>
            <NavigationMenu title="Services" items={servicesItems} href="#services" />
            <NavigationMenu title="Features" items={featuresItems} href="#features" />
            <NavigationMenu title="About" items={aboutItems} href="#about" />
            <NavigationMenu title="Contact" items={contactItems} href="#contact" />
          </nav>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            <Button className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </div>

          {/* Mobile theme toggle and menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-foreground hover:text-primary">Home</a>
              <a href="#services" className="block px-3 py-2 text-foreground hover:text-primary">Services</a>
              <a href="#features" className="block px-3 py-2 text-foreground hover:text-primary">Features</a>
              <a href="#about" className="block px-3 py-2 text-foreground hover:text-primary">About</a>
              <a href="#contact" className="block px-3 py-2 text-foreground hover:text-primary">Contact</a>
              <div className="px-3 py-2 flex items-center space-x-2">
                <ThemeToggle />
                <Button className="flex-1 bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}