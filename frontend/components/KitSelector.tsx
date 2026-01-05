import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

// Color mapping for each kit category
const kitColors: Record<
  string,
  { bg: string; text: string; accent: string; gradient: string }
> = {
  office: {
    bg: "bg-blue-500",
    text: "text-blue-50",
    accent: "border-blue-400",
    gradient: "from-blue-500 to-blue-600",
  },
  retail: {
    bg: "bg-green-500",
    text: "text-green-50",
    accent: "border-green-400",
    gradient: "from-green-500 to-green-600",
  },
  home: {
    bg: "bg-purple-500",
    text: "text-purple-50",
    accent: "border-purple-400",
    gradient: "from-purple-500 to-purple-600",
  },
  clinic: {
    bg: "bg-red-500",
    text: "text-red-50",
    accent: "border-red-400",
    gradient: "from-red-500 to-red-600",
  },
  warehouse: {
    bg: "bg-orange-500",
    text: "text-orange-50",
    accent: "border-orange-400",
    gradient: "from-orange-500 to-orange-600",
  },
  restaurant: {
    bg: "bg-yellow-500",
    text: "text-yellow-50",
    accent: "border-yellow-400",
    gradient: "from-yellow-500 to-yellow-600",
  },
  school: {
    bg: "bg-indigo-500",
    text: "text-indigo-50",
    accent: "border-indigo-400",
    gradient: "from-indigo-500 to-indigo-600",
  },
  gym: {
    bg: "bg-pink-500",
    text: "text-pink-50",
    accent: "border-pink-400",
    gradient: "from-pink-500 to-pink-600",
  },
  hotel: {
    bg: "bg-teal-500",
    text: "text-teal-50",
    accent: "border-teal-400",
    gradient: "from-teal-500 to-teal-600",
  },
  parking: {
    bg: "bg-cyan-500",
    text: "text-cyan-50",
    accent: "border-cyan-400",
    gradient: "from-cyan-500 to-cyan-600",
  },
  event: {
    bg: "bg-lime-500",
    text: "text-lime-50",
    accent: "border-lime-400",
    gradient: "from-lime-500 to-lime-600",
  },
  construction: {
    bg: "bg-amber-500",
    text: "text-amber-50",
    accent: "border-amber-400",
    gradient: "from-amber-500 to-amber-600",
  },
  temple: {
    bg: "bg-emerald-500",
    text: "text-emerald-50",
    accent: "border-emerald-400",
    gradient: "from-emerald-500 to-emerald-600",
  },
  hospital: {
    bg: "bg-rose-500",
    text: "text-rose-50",
    accent: "border-rose-400",
    gradient: "from-rose-500 to-rose-600",
  },
  delivery: {
    bg: "bg-violet-500",
    text: "text-violet-50",
    accent: "border-violet-400",
    gradient: "from-violet-500 to-violet-600",
  },
};

// Colors for sign checkmarks
const signColors = [
  "bg-blue-500 text-blue-50",
  "bg-green-500 text-green-50",
  "bg-purple-500 text-purple-50",
  "bg-red-500 text-red-50",
  "bg-orange-500 text-orange-50",
  "bg-yellow-500 text-yellow-50",
  "bg-indigo-500 text-indigo-50",
  "bg-pink-500 text-pink-50",
  "bg-teal-500 text-teal-50",
  "bg-cyan-500 text-cyan-50",
];

interface KitSelectorProps {
  selectedKitId: string;
  setSelectedKitId: (id: string) => void;
  selectedMaterialId: string;
  setSelectedMaterialId: (id: string) => void;
  signQuantities: { [key: string]: number };
  updateSignQuantity: (signKey: string, quantity: number) => void;
  addToCart: () => void;
  kits: any[];
  materials: any[];
}

interface MediaItem {
  type: string;
  url: string;
}

export const KitSelector = ({
  selectedKitId,
  setSelectedKitId,
  selectedMaterialId,
  setSelectedMaterialId,
  signQuantities,
  updateSignQuantity,
  addToCart,
  kits,
  materials,
}: KitSelectorProps) => {
  const selectedKit = kits.find((kit) => kit.id === selectedKitId) || kits[0];
  const selectedKitIndex =
    kits.findIndex((kit) => kit.id === selectedKitId) || 0;
  const selectedMaterial =
    materials.find((m) => m.id === selectedMaterialId) || materials[0];
  const [selectedSign, setSelectedSign] = useState<any>(null);
  const [isSignModalOpen, setIsSignModalOpen] = useState(false);

  // Embla carousel setup
  const autoplayPlugin = Autoplay({ delay: 3000, stopOnInteraction: true });
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
      skipSnaps: false,
    },
    [autoplayPlugin]
  );

  // Stop autoplay on hover
  const handleMouseEnter = () => {
    if (emblaApi && emblaApi.plugins) {
      const autoplay = emblaApi.plugins().autoplay;
      if (autoplay) autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (emblaApi && emblaApi.plugins) {
      const autoplay = emblaApi.plugins().autoplay;
      if (autoplay) autoplay.play();
    }
  };

  // Calculate the actual kit price based on selected material and sign quantities
  const kitPrice = selectedKit ? (() => {
    // Base kit price
    let basePrice = 0;
    switch (selectedMaterial.id) {
      case "sticker":
        basePrice = parseFloat(selectedKit.stickerkit_price || "0");
        break;
      case "standard":
        basePrice = parseFloat(selectedKit.standardkit_price || "0");
        break;
      case "premium":
        basePrice = parseFloat(selectedKit.premiumkit_price || "0");
        break;
      default:
        basePrice = parseFloat(selectedKit.standardkit_price || "0");
    }

    // Calculate additional cost for extra signs
    let extraSignsCost = 0;
    if (selectedKit.signs && Array.isArray(selectedKit.signs)) {
      selectedKit.signs.forEach((sign: any) => {
        const signKey = sign.sign_text;
        const quantity = signQuantities[signKey] || 1;
        if (quantity > 1) {
          // Get the sign price for the selected material
          let signPrice = 0;
          switch (selectedMaterial.id) {
            case "sticker":
              signPrice = parseFloat(sign.stickerkit_price || "0");
              break;
            case "standard":
              signPrice = parseFloat(sign.standardkit_price || "0");
              break;
            case "premium":
              signPrice = parseFloat(sign.premiumkit_price || "0");
              break;
            default:
              signPrice = parseFloat(sign.standardkit_price || "0");
          }
          // Add cost for extra signs (quantity - 1 because 1 is already included in base price)
          extraSignsCost += signPrice * (quantity - 1);
        }
      });
    }

    return basePrice + extraSignsCost;
  })() : 0;

  // Shuffle colors randomly for kits (memoized to prevent re-shuffling on quantity changes)
  const shuffledColors = useMemo(
    () => Object.values(kitColors).sort(() => Math.random() - 0.5),
    []
  );

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent className="w-5 h-5" /> : null;
  };

  const getFullUrl = (url: string) => {
    if (url.startsWith("http")) return url;
    // Remove leading slash if present since backend serves from /uploads
    const cleanUrl = url.startsWith("/") ? url.slice(1) : url;
    return `${
      process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5001"
    }/${cleanUrl}`;
  };

  return (
    <section
      id="kit-selector"
      className="py-20 bg-linear-to-br from-purple-50 via-blue-50 to-cyan-50"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Perfect Kit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            15 professionally curated kits with 10 signs each. Select the one
            that matches your space.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Kit Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl shadow-card border border-border p-4 lg:sticky lg:top-4">
              <h3 className="font-semibold text-foreground mb-4 px-2">
                Categories
              </h3>
              <div className="space-y-1 max-h-25 md:max-h-125 overflow-y-auto scrollbar-hide">
                {kits.map((kit, index) => {
                  const kitColor =
                    shuffledColors[index % shuffledColors.length];
                  return (
                    <Button
                      key={kit.id}
                      onClick={() => setSelectedKitId(kit.id)}
                      variant={selectedKitId === kit.id ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left justify-start",
                        selectedKitId === kit.id
                          ? `${kitColor.bg} ${kitColor.text} shadow-md hover:opacity-90`
                          : "hover:bg-muted text-foreground hover:translate-x-1"
                      )}
                    >
                      {getIcon(kit.icon)}
                      <span className="font-medium text-sm">{kit.name}</span>
                      {selectedKitId === kit.id && (
                        <Check className="w-4 h-4 ml-auto" />
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Kit Preview */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedKitId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-card rounded-2xl shadow-card border border-border overflow-hidden"
              >
                {/* Kit Header */}
                <div
                  className={`bg-linear-to-r ${
                    shuffledColors[selectedKitIndex % shuffledColors.length]
                      ?.gradient || "from-primary to-primary/80"
                  } p-6 text-primary-foreground`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
                      {getIcon(selectedKit.icon)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{selectedKit.name}</h3>
                      <p className="text-primary-foreground/80">
                        {selectedKit.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Kit Media */}
                {selectedKit.media && selectedKit.media.length > 0 && (
                  <div className="px-6 py-4">
                    {/* Viewport container */}
                    <div
                      className="overflow-hidden rounded-2xl shadow-lg border border-border bg-black"
                      ref={emblaRef}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      {/* Slider container */}
                      <div className="flex">
                        {selectedKit.media.map(
                          (item: MediaItem, index: number) => (
                            <div
                              key={index}
                              className="flex-[0_0_100%] min-w-0 relative h-75 md:h-100"
                            >
                              {item.type === "video" ? (
                                <video
                                  src={getFullUrl(item.url)}
                                  className="w-full h-full object-contain"
                                  controls
                                  muted
                                  autoPlay
                                  loop
                                />
                              ) : (
                                <img
                                  src={getFullUrl(item.url)}
                                  alt={`${selectedKit.name} media ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              )}

                              {/* Slide Counter Overlay */}
                              <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                                {index + 1} / {selectedKit.media.length}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
                  <h4 className="font-semibold text-center text-lg text-foreground mb-2">
                    Select Material
                  </h4>

                  {/* 3 Columns Grid with padding to allow for scaling without clipping */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1">
                    {materials.map((material) => {
                      const isSelected = selectedMaterialId === material.id;

                      return (
                        <motion.div
                          key={material.id}
                          animate={{
                            scale: isSelected ? 1.05 : 1, // 110% can be very aggressive, 105% is often cleaner
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                          className="relative"
                        >
                          <button
                            onClick={() => setSelectedMaterialId(material.id)}
                            className={cn(
                              "w-full h-full text-left p-5 rounded-2xl border-2 transition-all flex flex-col justify-between min-h-35",
                              isSelected
                                ? "border-accent bg-accent/5 shadow-lg shadow-accent/10 z-10"
                                : "border-border bg-card hover:border-accent/40 hover:shadow-md"
                            )}
                          >
                            {/* Content */}
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span
                                  className={cn(
                                    "font-bold text-base",
                                    isSelected
                                      ? "text-accent"
                                      : "text-foreground"
                                  )}
                                >
                                  {material.name}
                                </span>
                                {isSelected && (
                                  <Check className="w-5 h-5 text-accent shrink-0" />
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                                {material.description}
                              </p>
                            </div>

                            {/* Price Badge */}
                            <div className="mt-4 flex items-center justify-between">
                              {material.priceMultiplier > 1 ? (
                                <span className="text-[10px] font-bold uppercase tracking-tight bg-accent/20 text-accent px-2 py-1 rounded-lg">
                                  +
                                  {Math.round(
                                    (material.priceMultiplier - 1) * 100
                                  )}
                                  %
                                </span>
                              ) : (
                                <span className="text-[10px] font-medium text-muted-foreground uppercase">
                                  Base
                                </span>
                              )}
                            </div>
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Signs List */}
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    Customize Signs
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedKit.signs?.map((sign: any, index: number) => {
                      const signKey = sign.sign_text;
                      const quantity = signQuantities[signKey] || 1;
                      return (
                        <motion.div
                          key={sign.id || index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center justify-between p-3 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                          onClick={() => {
                            setSelectedSign(sign);
                            setIsSignModalOpen(true);
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-6 h-6 ${
                                signColors[index % signColors.length]
                              } rounded-full flex items-center justify-center shrink-0`}
                            >
                              <Check className="w-4 h-4" />
                            </div>
                            <span className="text-sm text-foreground">
                              {sign.sign_text}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateSignQuantity(signKey, Math.max(1, quantity - 1));
                              }}
                              disabled={quantity <= 1}
                              className="w-6 h-6 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="text-xs font-medium min-w-[16px] text-center">
                              {quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateSignQuantity(signKey, Math.min(100, quantity + 1));
                              }}
                              disabled={quantity >= 100}
                              className="w-6 h-6 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Price Summary */}
            <div className="bg-accent/10 rounded-2xl p-6 border border-accent/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-muted-foreground">Kit Price</p>
                  <p className="text-3xl font-bold text-foreground">
                    ₹{kitPrice.toFixed(0)}
                  </p>
                </div>
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => {
                    addToCart();
                    const element = document.getElementById("addons");
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Add to Cart & Continue
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Details Modal */}
      <Dialog open={isSignModalOpen} onOpenChange={setIsSignModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] bg-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              Sign Details
            </DialogTitle>
            <DialogDescription>
              Complete information about this sign
            </DialogDescription>
          </DialogHeader>

          {selectedSign && (
            <div className="space-y-6">
              {/* Sign Text */}
              <div>
                <h3 className="font-semibold text-foreground mb-2">Sign Text</h3>
                <p className="text-lg bg-muted p-3 rounded-lg">{selectedSign.sign_text}</p>
              </div>

              {/* Sign Details Grid */}
              <div className="grid grid-cols-2 gap-4">
                {selectedSign.id && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">ID</h3>
                    <p className="text-sm text-muted-foreground">{selectedSign.id}</p>
                  </div>
                )}



                {selectedSign.stickerkit_price && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Sticker Price</h3>
                    <p className="text-sm text-muted-foreground">₹{parseFloat(selectedSign.stickerkit_price).toFixed(2)}</p>
                  </div>
                )}

                {selectedSign.standardkit_price && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Standard Price</h3>
                    <p className="text-sm text-muted-foreground">₹{parseFloat(selectedSign.standardkit_price).toFixed(2)}</p>
                  </div>
                )}

                {selectedSign.premiumkit_price && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Premium Price</h3>
                    <p className="text-sm text-muted-foreground">₹{parseFloat(selectedSign.premiumkit_price).toFixed(2)}</p>
                  </div>
                )}

                {selectedSign.is_active !== undefined && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Status</h3>
                    <p className={`text-sm ${selectedSign.is_active ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedSign.is_active ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                )}

                {selectedSign.category_id && (
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Category ID</h3>
                    <p className="text-sm text-muted-foreground">{selectedSign.category_id}</p>
                  </div>
                )}
              </div>

              {/* Timestamps */}
              {(selectedSign.created_at || selectedSign.updated_at) && (
                <div className="grid grid-cols-2 gap-4">
                  {selectedSign.created_at && (
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Created</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(selectedSign.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  {selectedSign.updated_at && (
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Last Updated</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(selectedSign.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Media */}
              {selectedSign.media && selectedSign.media.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Media</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedSign.media.map((item: MediaItem, index: number) => (
                      <div key={index} className="border rounded-lg overflow-hidden">
                        {item.type === "video" ? (
                          <video
                            src={getFullUrl(item.url)}
                            className="w-full h-32 object-cover"
                            controls
                            muted
                          />
                        ) : (
                          <img
                            src={getFullUrl(item.url)}
                            alt={`Sign media ${index + 1}`}
                            className="w-full h-32 object-cover"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
