import { motion } from 'framer-motion';
import { useGetAddonsQuery } from '@/app/features/addons/addonsApi';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Color mapping for add-ons
const addOnColors = [
  { bg: 'bg-blue-500', text: 'text-blue-50', card: 'border-blue-200 bg-blue-50/50' },
  { bg: 'bg-green-500', text: 'text-green-50', card: 'border-green-200 bg-green-50/50' },
  { bg: 'bg-purple-500', text: 'text-purple-50', card: 'border-purple-200 bg-purple-50/50' },
  { bg: 'bg-orange-500', text: 'text-orange-50', card: 'border-orange-200 bg-orange-50/50' },
  { bg: 'bg-pink-500', text: 'text-pink-50', card: 'border-pink-200 bg-pink-50/50' },
];

interface AddOnsSectionProps {
  addOnQuantities: { [key: string]: number };
  updateAddOnQuantity: (id: string, delta: number) => void;
  addOnsTotal: number;
}

export const AddOnsSection = ({
  addOnQuantities,
  updateAddOnQuantity,
  addOnsTotal,
}: AddOnsSectionProps) => {
  const { data: addOns = [], isLoading, error } = useGetAddonsQuery();

  if (isLoading) {
    return (
      <section id="addons" className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="container mx-auto px-4 text-center">
          <p>Loading add-ons...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="addons" className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="container mx-auto px-4 text-center">
          <p>Error loading add-ons. Please try again later.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="addons" className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Universal Add-ons
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Enhance your kit with these essential signs that work for any space.
          </p>
        </motion.div>

        {/* Add-ons Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-12">
          {addOns.map((addon, index) => {
            const addonId = addon.id.toString();
            const quantity = addOnQuantities[addonId] || 0;
            const colorScheme = addOnColors[index % addOnColors.length];

            return (
              <motion.div
                key={addon.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.4 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={cn(
                  "group bg-card rounded-2xl shadow-md border-2 transition-all duration-300 hover:shadow-lg overflow-hidden",
                  quantity > 0
                    ? `${colorScheme.card} border-4 shadow-xl`
                    : "border-border hover:border-primary/30"
                )}
              >
                {/* Media Section */}
                <div className="relative aspect-square bg-muted overflow-hidden">
                  {addon.media && addon.media.length > 0 ? (
                    <>
                      {addon.media[0].type === 'video' ? (
                        <video
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          muted
                          loop
                          autoPlay
                          playsInline
                        >
                          <source src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${addon.media[0].url}`} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          src={`${process.env.NEXT_PUBLIC_BACKEND_URL}${addon.media[0].url}`}
                          alt={addon.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className={`w-12 h-12 ${colorScheme.bg} rounded-xl flex items-center justify-center shadow-md`}>
                        <span className={`text-lg font-bold ${colorScheme.text}`}>
                          {addon.name.charAt(0)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Quantity Badge */}
                  {quantity > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 shadow-md"
                    >
                      <span className={`text-xs font-bold ${colorScheme.bg.replace('bg-', 'text-')} flex items-center gap-1`}>
                        <span className="w-1.5 h-1.5 bg-current rounded-full"></span>
                        {quantity}
                      </span>
                    </motion.div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-4">
                  {/* Title and Price */}
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-sm text-foreground leading-tight pr-2 line-clamp-2">{addon.name}</h3>
                    <div className="text-right flex-shrink-0">
                      <p className="text-lg font-bold text-accent">₹{parseFloat(addon.price).toFixed(2)}</p>
                      {quantity > 0 && (
                        <p className="text-xs text-muted-foreground">
                          ₹{(parseFloat(addon.price) * quantity).toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Stock Status */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      addon.stockStatus === 'in_stock' ? 'bg-green-500' :
                      addon.stockStatus === 'low_stock' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="text-xs text-muted-foreground capitalize">
                      {addon.stockStatus.replace('_', ' ')} ({addon.stock})
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between bg-muted/50 rounded-xl p-1.5">
                    <Button
                      onClick={() => updateAddOnQuantity(addonId, -1)}
                      disabled={quantity === 0}
                      size="sm"
                      variant="ghost"
                      className={cn(
                        "w-8 h-8 rounded-lg transition-all",
                        quantity > 0
                          ? `${colorScheme.bg} ${colorScheme.text} hover:opacity-90 shadow-sm`
                          : "text-muted-foreground hover:text-muted-foreground/80 hover:bg-muted"
                      )}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>

                    <div className="flex flex-col items-center">
                      <span className="font-bold text-sm text-foreground">{quantity}</span>
                      <span className="text-xs text-muted-foreground">Qty</span>
                    </div>

                    <Button
                      onClick={() => updateAddOnQuantity(addonId, 1)}
                      size="sm"
                      variant="default"
                      className={cn(
                        "w-8 h-8 rounded-lg shadow-sm transition-all hover:shadow-md",
                        `${colorScheme.bg} ${colorScheme.text} hover:opacity-90 hover:scale-105`
                      )}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Add-ons Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl shadow-card border border-border p-4 md:p-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-white/80">Add-ons Total</p>
              <p className="text-2xl font-bold text-white">
                ₹{addOnsTotal.toFixed(0)}
                {addOnsTotal === 0 && (
                  <span className="text-sm font-normal text-white/60 ml-2">
                    (No add-ons selected)
                  </span>
                )}
              </p>
            </div>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => {
                const element = document.getElementById('checkout');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group"
            >
              Proceed to Checkout
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
