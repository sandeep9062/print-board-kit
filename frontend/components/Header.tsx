import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Package, Plus, CreditCard, Monitor, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useAuth } from '@/app/auth/auth-client';
import Profile from './Profile';

interface HeaderProps {
  grandTotal: number;
}

export const Header = ({ grandTotal }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Kits', id: 'kit-selector', icon: Package },
    { label: 'Add-ons', id: 'addons', icon: Plus },
    { label: 'Checkout', id: 'checkout', icon: CreditCard },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-gradient-to-r from-card/95 via-card/98 to-card/95 backdrop-blur-md shadow-xl border-b border-border/50"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <motion.a
            href="/"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 group"
          >
            <motion.div
              whileHover={{ rotate: 5 }}
              className={cn(
                "p-2 rounded-lg transition-all duration-300",
                isScrolled
                  ? "bg-accent/10 group-hover:bg-accent/20"
                  : "bg-white/10 group-hover:bg-white/20 backdrop-blur-sm"
              )}
            >
              <Monitor className={cn(
                "w-6 h-6 md:w-7 md:h-7 transition-colors",
                isScrolled ? "text-accent" : "text-foreground"
              )} />
            </motion.div>
            <span className={cn(
              "font-display font-bold text-lg md:text-xl transition-all duration-300",
              isScrolled
                ? "text-foreground group-hover:text-accent"
                : "text-foreground group-hover:text-accent"
            )}>
              SignKit
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-accent/10 hover:text-accent hover:shadow-md",
                    isScrolled ? "text-foreground" : "text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          {/* Cart and Auth Buttons */}
          <div className="flex items-center gap-4">
            {user ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex"
              >
                 <Profile user/>
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex"
              >
                <Link href="/auth">
                  <Button
                    variant="outline"
                    size="sm"
                    className="shadow-md hover:shadow-lg transition-all duration-300 font-semibold"
                  >
                    <User className="w-4 h-4" />
                    Login
                  </Button>
                </Link>
              </motion.div>
            )}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="accent"
                size="sm"
                onClick={() => scrollTo('checkout')}
                className="hidden sm:flex shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
              >
                <ShoppingBag className="w-4 h-4" />
                ₹{grandTotal.toFixed(0)}
              </Button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-lg hover:bg-accent/10 transition-all duration-200"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isMobileMenuOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6 text-foreground" />
                  ) : (
                    <Menu className="w-6 h-6 text-foreground" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-card/98 backdrop-blur-md border-b border-border shadow-xl"
          >
            <nav className="container mx-auto px-4 py-6 space-y-3">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    variant="ghost"
                    size="lg"
                    className="flex items-center gap-3 w-full text-left py-4 px-4 rounded-xl hover:bg-accent/10 hover:text-accent transition-all duration-200 text-foreground font-medium group justify-start"
                  >
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    {item.label}
                  </Button>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-4 border-t border-border space-y-3"
              >
                {user ? (
                 <Profile user/>
                ) : (
                  <Link href="/auth" className="block">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <User className="w-5 h-5" />
                      Login / Sign Up
                    </Button>
                  </Link>
                )}
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => scrollTo('checkout')}
                  className="w-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Checkout - ₹{grandTotal.toFixed(0)}
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
