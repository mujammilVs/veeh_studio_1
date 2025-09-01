import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

interface NavItem {
  name: string;
  path: string;
  hasDropdown: boolean;
  dropdownItems?: { name: string; path: string }[];
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const navItems: NavItem[] = [
    {
      name: 'Home',
      path: '/',
      hasDropdown: false
    },
    {
      name: 'Services',
      path: '/services',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Interior Design', path: '/services#interior' },
        { name: 'Exterior Design', path: '/exterior-design' },
        { name: 'Custom Design', path: '/services#custom' },
        { name: 'Concept Planning', path: '/concept-planning' },
        { name: 'Project Management', path: '/services#management' }
      ]
    },
    {
      name: 'About',
      path: '/about',
      hasDropdown: true,
      dropdownItems: [
        { name: 'Our Story', path: '/about' },
        { name: 'Team', path: '/team' }
      ]
    },
    {
      name: 'Portfolio',
      path: '/portfolio',
      hasDropdown: false
    },
    {
      name: 'Blog',
      path: '/blog',
      hasDropdown: false
    },
    {
      name: 'Contact',
      path: '/contact',
      hasDropdown: false
    }
  ];

  if (!isOpen) return null;

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const handleLinkClick = () => {
    setOpenDropdown(null);
    onClose();
  };

  return (
    <div className="lg:hidden bg-white shadow-lg py-4 px-6 absolute top-full left-0 right-0 z-40 border-t">
      <nav className="container mx-auto space-y-2">
        {navItems.map((item) => (
          <div key={item.name}>
            {item.hasDropdown ? (
              <button
                onClick={() => toggleDropdown(item.name)}
                className="w-full flex justify-between items-center text-left text-gray-700 hover:text-black transition-colors py-2 font-medium tracking-wider"
              >
                <span>{item.name}</span>
                {openDropdown === item.name ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                )}
              </button>
            ) : (
              <Link
                to={item.path}
                className="block text-gray-700 hover:text-black transition-colors py-2 font-medium tracking-wider"
                onClick={handleLinkClick}
              >
                {item.name}
              </Link>
            )}

            {/* Dropdown Items */}
            {item.hasDropdown && openDropdown === item.name && (
              <div className="ml-4 border-l border-gray-200 pl-3 mt-1 space-y-1">
                {item.dropdownItems?.map((dropdownItem) => (
                  <Link
                    key={dropdownItem.name}
                    to={dropdownItem.path}
                    className="block text-sm text-gray-600 hover:text-black transition-colors py-1"
                    onClick={handleLinkClick}
                  >
                    {dropdownItem.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default MobileMenu;