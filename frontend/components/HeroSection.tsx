import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowDown, Check, X, Sparkles, Clock, Truck, Users } from 'lucide-react';

export const HeroSection = () => {
  const scrollToKits = () => {
    const element = document.getElementById('kit-selector');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5" />
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b6b' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3Cg fill='%234ecdc4' fill-opacity='0.1'%3E%3Ccircle cx='10' cy='10' r='1.5'/%3E%3C/g%3E%3Cg fill='%2345b7d1' fill-opacity='0.1'%3E%3Ccircle cx='50' cy='10' r='1.5'/%3E%3C/g%3E%3Cg fill='%2396ceb4' fill-opacity='0.1'%3E%3Ccircle cx='10' cy='50' r='1.5'/%3E%3C/g%3E%3Cg fill='%23ffeaa7' fill-opacity='0.1'%3E%3Ccircle cx='50' cy='50' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-16 right-16 w-20 h-20 bg-gradient-to-br from-pink-400/20 to-rose-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-32 left-16 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 25, 0],
            rotate: [0, 360, 180],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4,
          }}
          className="absolute bottom-32 right-24 w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            x: [0, -15, 0],
            rotate: [180, 0, 360],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-20 left-32 w-18 h-18 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 3,
          }}
          className="absolute top-1/2 left-8 w-14 h-14 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent border border-accent/20"
            >
         
              <span className="text-sm font-medium">Premium Quality Signs</span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Professional Signage for Your Space in{' '}
              <span className="text-accent">5 Minutes</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Transform your business with 15 curated sign kits. No design skills needed. 
              Just pick, customize, and order.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size="xl" 
                onClick={scrollToKits}
                className="group"
              >
                Choose Your Kit
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button variant="outline" size="xl">
                View All 150+ Signs
              </Button>
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center gap-6 pt-6"
            >
              <div className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-3 py-2 rounded-lg border border-border/50">
                <Truck className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground font-medium">Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-3 py-2 rounded-lg border border-border/50">
                <Clock className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground font-medium">Same Day Dispatch</span>
              </div>
              <div className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-3 py-2 rounded-lg border border-border/50">
                <Users className="w-4 h-4 text-success" />
                <span className="text-sm text-muted-foreground font-medium">10,000+ Happy Customers</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Comparison Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Colorful background accent */}
            <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/5 via-purple-400/5 to-pink-400/5 rounded-3xl blur-2xl -z-10" />
            <div className="grid grid-cols-2 gap-6 relative">
              {/* Before - Messy */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-card-hover transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-orange-100 via-yellow-50 to-red-50 dark:from-orange-900/20 dark:via-yellow-900/20 dark:to-red-900/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {/* Messy paper signs illustration with improved design */}
                    <div className="absolute inset-4 flex flex-col gap-2">
                      <motion.div
                        animate={{ rotate: [2, 3, 2] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="h-8 bg-orange-200 dark:bg-orange-800/50 rounded transform rotate-2 flex items-center px-2 border border-orange-300 dark:border-orange-700/50"
                      >
                        <span className="text-[10px] text-orange-800 dark:text-orange-200 font-mono font-semibold">MEETING</span>
                      </motion.div>
                      <motion.div
                        animate={{ rotate: [-1, -2, -1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                        className="h-8 bg-red-200 dark:bg-red-800/50 rounded transform -rotate-1 flex items-center px-2 border border-red-300 dark:border-red-700/50"
                      >
                        <span className="text-[10px] text-red-800 dark:text-red-200 font-mono font-semibold">DO NOT ENTER</span>
                      </motion.div>
                      <motion.div
                        animate={{ rotate: [3, 4, 3] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                        className="h-8 bg-yellow-200 dark:bg-yellow-800/50 rounded transform rotate-3 flex items-center px-2 border border-yellow-300 dark:border-yellow-700/50"
                      >
                        <span className="text-[10px] text-yellow-800 dark:text-yellow-200 font-mono font-semibold">QUIET PLEASE</span>
                      </motion.div>
                      <motion.div
                        animate={{ rotate: [-2, -3, -2] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                        className="h-8 bg-pink-200 dark:bg-pink-800/50 rounded transform -rotate-2 flex items-center px-2 border border-pink-300 dark:border-pink-700/50"
                      >
                        <span className="text-[10px] text-pink-800 dark:text-pink-200 font-mono font-semibold">NO FOOD</span>
                      </motion.div>
                    </div>
                    {/* Faded overlay to show deterioration */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-yellow-500/10 to-orange-500/10 rounded-lg" />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <X className="w-5 h-5 text-destructive" />
                    <span className="font-medium text-foreground">Paper Signs</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Looks unprofessional, fades quickly
                  </p>
                </div>
              </motion.div>

              {/* After - Clean */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="relative group"
                whileHover={{ scale: 1.02 }}
              >
                <div className="bg-card rounded-2xl p-6 shadow-card border-2 border-accent hover:shadow-card-hover transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-indigo-900/20 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {/* Clean professional signs illustration with enhanced design */}
                    <div className="absolute inset-4 flex flex-col gap-3">
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: [0, -1, 0] }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                      >
                        <span className="text-xs text-white font-bold tracking-wide">MEETING IN PROGRESS</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: [0, 1, 0] }}
                        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                        className="h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                      >
                        <span className="text-xs text-white font-bold tracking-wide">STAFF ONLY</span>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05, rotate: [0, -1, 0] }}
                        transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
                        className="h-10 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                      >
                        <span className="text-xs text-white font-bold tracking-wide">WELCOME</span>
                      </motion.div>
                    </div>
                    {/* Colorful glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-emerald-500/10 rounded-lg" />
                    {/* Sparkle effects */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                    <div className="absolute bottom-3 left-3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                    <div className="absolute top-1/2 left-2 w-1 h-1 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Check className="w-5 h-5 text-success" />
                    <span className="font-medium text-foreground">Professional Signs</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Premium quality, lasts for years
                  </p>
                </div>
                {/* Popular Badge with animation */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                  className="absolute -top-3 -right-3 bg-gradient-to-r from-accent to-accent/90 text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-lg"
                >
                  RECOMMENDED
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3 cursor-pointer group"
          onClick={scrollToKits}
        >
          <div className="bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50 shadow-lg">
            <span className="text-sm text-muted-foreground font-medium">Explore sign kits</span>
          </div>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              background: [
                'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))',
                'linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1))',
                'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))'
              ]
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              background: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="p-3 rounded-full border border-purple-300/50 group-hover:border-purple-400/70 transition-colors shadow-lg"
          >
            <ArrowDown className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
