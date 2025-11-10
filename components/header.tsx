"use client"

import { Menu, ShoppingCart, Heart, User, Crown } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-center relative">
        {/* Left Menu Button - Only visible on mobile, drawer on click */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="absolute left-3 sm:left-4 p-2 hover:bg-secondary rounded-lg transition md:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Navigation - Left side */}
        <div className="hidden md:flex absolute left-4 items-center gap-4">
          <button className="p-2 hover:bg-secondary rounded-lg transition">
            <Menu size={20} />
          </button>
          <nav className="flex items-center gap-4">
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Sofás
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Sillas
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Camas
            </a>
          </nav>
        </div>

        {/* Center Logo - Perfectly centered */}
        <div className="flex flex-col items-center gap-0.5">
          <Crown size={16} className="sm:size-5 text-primary" />
          <h1 className="text-sm sm:text-lg font-bold text-foreground whitespace-nowrap">ONLY COMFORT</h1>
        </div>

        {/* Right Icons - Desktop only (no Search icon here) */}
        <div className="absolute right-3 sm:right-4 flex items-center gap-1 sm:gap-2">
          <button className="hidden sm:flex p-1.5 sm:p-2 hover:bg-secondary rounded-lg transition">
            <User size={18} className="sm:size-5" />
          </button>
          <button className="hidden sm:flex p-1.5 sm:p-2 hover:bg-secondary rounded-lg transition">
            <Heart size={18} className="sm:size-5" />
          </button>
          <button className="hidden sm:flex p-1.5 sm:p-2 hover:bg-secondary rounded-lg transition relative">
            <ShoppingCart size={18} className="sm:size-5" />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
              2
            </span>
          </button>
          {/* Mobile profile icon */}
          <button className="md:hidden p-1.5 hover:bg-secondary rounded-lg transition">
            <User size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="px-4 py-4 space-y-3 flex flex-col">
            <a href="#" className="text-sm font-medium hover:text-primary transition py-2">
              Sofás
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition py-2">
              Sillas
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition py-2">
              Camas
            </a>
            <div className="border-t border-border pt-3 mt-3 space-y-3">
              <a href="#" className="text-sm font-medium hover:text-primary transition py-2 flex items-center gap-2">
                <Heart size={18} />
                Favoritos
              </a>
              <a href="#" className="text-sm font-medium hover:text-primary transition py-2 flex items-center gap-2">
                <ShoppingCart size={18} />
                Carrito
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
