import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface MenuItem {
  title: string;
  href: string;
  description?: string;
}

interface NavigationMenuProps {
  title: string;
  items: MenuItem[];
  href: string;
}

export function NavigationMenu({ title, items, href }: NavigationMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <a 
        href={href}
        className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors py-2"
      >
        <span>{title}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
          isOpen ? 'rotate-180' : 'rotate-0'
        }`} />
      </a>

      {/* Dropdown Menu */}
      <div className={`absolute top-full left-0 mt-1 w-80 bg-card border border-border rounded-lg shadow-lg transition-all duration-200 ${
        isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
      }`}>
        <div className="p-2">
          {items.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block p-3 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors group"
            >
              <div className="font-medium text-foreground group-hover:text-primary">
                {item.title}
              </div>
              {item.description && (
                <div className="text-sm text-muted-foreground mt-1">
                  {item.description}
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}