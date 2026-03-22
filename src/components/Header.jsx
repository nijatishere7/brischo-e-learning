// Hooks
import { useState } from "react";

// Components
import Logo from "./Logo";
import Button from "./Button";
import SearchInput from "./SearchInput";

// Data
import { navItems } from "../data/data";

// Icons
import { RiMenuLine, RiArrowDownSLine, RiCloseLine } from "@remixicon/react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 left-0 w-full bg-white p-4 border-b border-neutral-200 z-50">
      <div className="px-4 sm:px-8 flex items-center justify-between flex-wrap">
        <Logo />
        <nav className="lg:hidden relative">
          <button
            className="p-3 shadow-util rounded-full font-medium hover:bg-neutral-100 focus:bg-neutral-200 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <RiCloseLine /> : <RiMenuLine />}
          </button>

          <ul
            className={`absolute top-full right-0 w-full bg-white shadow-util rounded-lg mt-3 min-w-50 transition opacity-0 invisible ${isMenuOpen ? "opacity-100 visible" : ""}`}
          >
            {navItems.map((item) => (
              <li key={item.id} className="relative group">
                <a
                  href={item.href}
                  className="flex items-center justify-between px-4 py-1.5 rounded-lg gap-1 text-gray-600 hover:text-lime-600 hover:bg-lime-50 transition-all"
                >
                  {item.label}{" "}
                  {item.hasDropdown && (
                    <RiArrowDownSLine className="group-hover:rotate-180 group-focus:rotate-180 transition-transform duration-500" />
                  )}
                </a>
                {item.hasDropdown && (
                  <ul
                    className="absolute top-full right-0 w-full bg-white shadow-util rounded-lg mt-1 min-w-50 border border-neutral-200 z-50 opacity-0 
                      invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden"
                  >
                    {item.dropdown.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="block px-4 py-2 hover:text-lime-600 hover:bg-lime-50 transition-colors"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <nav className="hidden flex-1 lg:flex flex-wrap">
          <div className="mx-auto flex items-center gap-8">
            <div className="hidden xl:block">
              <SearchInput />
            </div>
            <ul className="flex gap-8">
              {navItems.map((item) => (
                <li key={item.id} className="relative group">
                  <a
                    href={item.href}
                    className="text-gray-600 hover:text-lime-600 focus:text-lime-600 flex items-center gap-1 transition-colors"
                  >
                    {item.label}{" "}
                    {item.hasDropdown && (
                      <RiArrowDownSLine className="group-hover:rotate-180 group-focus:rotate-180 transition-transform duration-500" />
                    )}
                  </a>
                  {item.hasDropdown && (
                    <ul
                      className="absolute top-full left-0 bg-white shadow-util rounded-lg mt-1 min-w-50 border border-neutral-200 z-50 opacity-0 
                      invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden"
                    >
                      {item.dropdown.map((link) => (
                        <li key={link}>
                          <a
                            href={item.href}
                            className="block px-4 py-2 hover:text-lime-600 hover:bg-lime-50 transition-colors"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <Button label="Sign Up" />
        </nav>

        <div className="xl:hidden w-full mt-4">
          <SearchInput />
        </div>
      </div>
    </header>
  );
}
