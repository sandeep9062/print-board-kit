"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Package, Gift, CreditCard, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import PaymentButton from './PaymentButton';
import { useToast } from '@/hooks/use-toast';


interface CheckoutSectionProps {
  cart: any[];
  addOnQuantities: { [key: string]: number };
  orderBumpSelections: { [key: string]: boolean };
  toggleOrderBump: (id: string) => void;
  removeFromCart: (id: string) => void;
  updateCartItemQuantity: (id: string, quantity: number) => void;
  addOnsTotal: number;
  orderBumpsTotal: number;
  grandTotal: number;
  materials: any[];
  kits: any[];
  addOns: any[];
  orderBumps: any[];
}

export const CheckoutSection = ({
  cart,
  addOnQuantities,
  orderBumpSelections,
  toggleOrderBump,
  removeFromCart,
  updateCartItemQuantity,
  addOnsTotal,
  orderBumpsTotal,
  grandTotal,
  materials,
  kits,
  addOns,
  orderBumps,
}: CheckoutSectionProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  const selectedAddOns = addOns.filter(addon => (addOnQuantities[addon.id] || 0) > 0);

  // Check if shipping form is complete
  const isShippingFormComplete = () => {
    return (
      shippingForm.firstName.trim() &&
      shippingForm.lastName.trim() &&
      shippingForm.email.trim() &&
      shippingForm.phone.trim() &&
      shippingForm.address.trim() &&
      shippingForm.city.trim() &&
      shippingForm.pincode.trim()
    );
  };

  const handleShippingFormChange = (field: string, value: string) => {
    setShippingForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const steps = [
    { id: 1, name: 'Confirm Selection', icon: Package },
    { id: 2, name: 'Order Bumps', icon: Gift },
    { id: 3, name: 'Payment', icon: CreditCard },
  ];

  return (
    <section id="checkout" className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Complete Your Order
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Just a few more steps to professional signage for your space.
          </p>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 bg-card rounded-full p-2 shadow-card border border-border">
            {steps.map((step, index) => {
              const stepColors = [
                { active: 'bg-blue-500 text-white', completed: 'bg-blue-500 text-white' },
                { active: 'bg-green-500 text-white', completed: 'bg-green-500 text-white' },
                { active: 'bg-purple-500 text-white', completed: 'bg-purple-500 text-white' },
              ];
              const colorScheme = stepColors[index];
              return (
                <div key={step.id} className="flex items-center">
                  <Button
                    onClick={() => setCurrentStep(step.id)}
                    variant={currentStep === step.id ? "default" : "ghost"}
                    size="sm"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                      currentStep === step.id
                        ? colorScheme.active
                        : currentStep > step.id
                        ? colorScheme.completed
                        : "text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <step.icon className="w-4 h-4" />
                    )}
                    <span className="font-medium text-sm hidden sm:inline">{step.name}</span>
                  </Button>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "w-8 h-0.5 mx-2",
                      currentStep > step.id ? "bg-green-500" : "bg-border"
                    )} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 1: Confirm Selection */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-card rounded-2xl shadow-card border border-border overflow-hidden"
              >
                <div className="p-6 border-b border-border">
                  <h3 className="text-xl font-bold text-foreground">Order Summary</h3>
                </div>
                
                <div className="p-6 space-y-6">
                  {/* Cart Items */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Selected Kits</h4>
                    {cart.map((item, index) => {
                      const kit = kits.find(k => k.id === item.kitId);
                      const material = materials.find(m => m.id === item.materialId);

                      // Calculate base price and extra signs cost
                      let basePrice = 0;
                      switch (item.materialId) {
                        case "sticker":
                          basePrice = parseFloat(kit?.stickerkit_price || "0");
                          break;
                        case "standard":
                          basePrice = parseFloat(kit?.standardkit_price || "0");
                          break;
                        case "premium":
                          basePrice = parseFloat(kit?.premiumkit_price || "0");
                          break;
                        default:
                          basePrice = parseFloat(kit?.standardkit_price || "0");
                      }

                      let extraSignsCost = 0;
                      if (kit?.signs && Array.isArray(kit.signs)) {
                        kit.signs.forEach((sign: { sign_text: string; stickerkit_price?: string | number; standardkit_price?: string | number; premiumkit_price?: string | number }) => {
                          const signKey = sign.sign_text;
                          const quantity = item.signQuantities[signKey] || 1;
                          if (quantity > 1) {
                            let signPrice = 0;
                            switch (item.materialId) {
                              case "sticker":
                                signPrice = parseFloat(String(sign.stickerkit_price || "0"));
                                break;
                              case "standard":
                                signPrice = parseFloat(String(sign.standardkit_price || "0"));
                                break;
                              case "premium":
                                signPrice = parseFloat(String(sign.premiumkit_price || "0"));
                                break;
                              default:
                                signPrice = parseFloat(String(sign.standardkit_price || "0"));
                            }
                            extraSignsCost += signPrice * (quantity - 1);
                          }
                        });
                      }

                      const totalItemPrice = (basePrice + extraSignsCost) * item.quantity;

                      return (
                        <div key={item.id} className="flex items-start gap-4 p-4 bg-muted rounded-xl">
                          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Package className="w-8 h-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-foreground">{kit?.name || 'Unknown Kit'} Kit</h4>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                Remove
                              </Button>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {material?.name} • Quantity: {item.quantity}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Base price: ₹{basePrice.toFixed(0)}
                              {extraSignsCost > 0 && ` + Extra signs: ₹${extraSignsCost.toFixed(0)}`}
                            </p>
                            {/* Show sign quantities breakdown */}
                            {kit?.signs && Object.keys(item.signQuantities).length > 0 && (
                              <div className="mt-2 text-xs text-muted-foreground">
                                {kit.signs
                                  .filter((sign: { sign_text: string }) => item.signQuantities[sign.sign_text] > 1)
                                  .map((sign: { sign_text: string }) => `${sign.sign_text}: ${item.signQuantities[sign.sign_text]}`)
                                  .join(', ')}
                              </div>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-foreground">₹{totalItemPrice.toFixed(0)}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateCartItemQuantity(item.id, Math.max(1, item.quantity - 1))}
                                disabled={item.quantity <= 1}
                              >
                                -
                              </Button>
                              <span className="text-sm font-medium">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                              >
                                +
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Add-ons */}
                  {selectedAddOns.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium text-foreground">Add-ons</h4>
                      {selectedAddOns.map(addon => {
                        const qty = addOnQuantities[addon.id];
                        return (
                          <div key={addon.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                            <span className="text-muted-foreground">
                              {addon.name} × {qty}
                            </span>
                            <span className="font-medium text-foreground">
                              ₹{(addon.price * qty).toFixed(0)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Totals */}
                  <div className="pt-4 border-t border-border space-y-2">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Kits Total</span>
                      <span>₹{(cart.reduce((total, item) => total + (item.price * item.quantity), 0)).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Add-ons</span>
                      <span>₹{addOnsTotal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-foreground pt-2">
                      <span>Subtotal</span>
                      <span>₹{(cart.reduce((total, item) => total + (item.price * item.quantity), 0) + addOnsTotal).toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-muted border-t border-border">
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => setCurrentStep(2)}
                  >
                    Continue to Special Offers
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Order Bumps */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-card rounded-2xl shadow-card border border-border overflow-hidden"
              >
                <div className="p-6 border-b border-border">
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Gift className="w-6 h-6 text-accent" />
                    Special One-Time Offers
                  </h3>
                  <p className="text-muted-foreground mt-1">
                    Exclusive deals available only during checkout
                  </p>
                </div>
                
                <div className="p-6 space-y-4">
                  {orderBumps.map((bump, index) => {
                    const bumpColors = [
                      { border: 'border-blue-400', bg: 'bg-blue-50/50', badge: 'bg-blue-500 text-white', price: 'text-blue-600' },
                      { border: 'border-green-400', bg: 'bg-green-50/50', badge: 'bg-green-500 text-white', price: 'text-green-600' },
                    ];
                    const colorScheme = bumpColors[index % bumpColors.length];
                    return (
                      <motion.div
                        key={bump.id}
                        whileHover={{ scale: 1.01 }}
                        className={cn(
                          "p-4 rounded-xl border-2 cursor-pointer transition-all",
                          orderBumpSelections[bump.id]
                            ? `${colorScheme.border} ${colorScheme.bg} border-4`
                            : "border-border hover:border-accent/50"
                        )}
                        onClick={() => toggleOrderBump(bump.id)}
                      >
                        <div className="flex items-start gap-4">
                          <Checkbox
                            checked={orderBumpSelections[bump.id] || false}
                            onCheckedChange={() => toggleOrderBump(bump.id)}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-foreground">{bump.name}</h4>
                              <span className={`${colorScheme.badge} text-xs px-2 py-0.5 rounded-full font-bold`}>
                                SAVE 20%
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{bump.description}</p>
                          </div>
                          <p className={`font-bold ${colorScheme.price} text-lg`}>+₹{bump.price}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="p-6 bg-muted border-t border-border flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="flex-1"
                    onClick={() => setCurrentStep(1)}
                  >
                    Back
                  </Button>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="flex-1"
                    onClick={() => setCurrentStep(3)}
                  >
                    Continue to Payment
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Shipping Form */}
                  <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                    <div className="p-6 border-b border-border">
                      <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-accent" />
                        Shipping Address
                      </h3>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            First Name *
                          </label>
                          <Input
                            placeholder="John"
                            value={shippingForm.firstName}
                            onChange={(e) => handleShippingFormChange('firstName', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            Last Name *
                          </label>
                          <Input
                            placeholder="Doe"
                            value={shippingForm.lastName}
                            onChange={(e) => handleShippingFormChange('lastName', e.target.value)}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Email *
                        </label>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          value={shippingForm.email}
                          onChange={(e) => handleShippingFormChange('email', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Phone *
                        </label>
                        <Input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={shippingForm.phone}
                          onChange={(e) => handleShippingFormChange('phone', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">
                          Address *
                        </label>
                        <Input
                          placeholder="123 Main Street"
                          value={shippingForm.address}
                          onChange={(e) => handleShippingFormChange('address', e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            City *
                          </label>
                          <Input
                            placeholder="Mumbai"
                            value={shippingForm.city}
                            onChange={(e) => handleShippingFormChange('city', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-foreground mb-2 block">
                            PIN Code *
                          </label>
                          <Input
                            placeholder="400001"
                            value={shippingForm.pincode}
                            onChange={(e) => handleShippingFormChange('pincode', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Total */}
                  <div className="space-y-6">
                    <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
                      <div className="p-6 border-b border-border">
                        <h3 className="text-xl font-bold text-foreground">Order Total</h3>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Kits Total</span>
                          <span>₹{(cart.reduce((total, item) => total + (item.price * item.quantity), 0)).toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Add-ons</span>
                          <span>₹{addOnsTotal.toFixed(0)}</span>
                        </div>
                        {orderBumpsTotal > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Special Offers</span>
                            <span>₹{orderBumpsTotal.toFixed(0)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-muted-foreground">
                          <span>Shipping</span>
                          <span className="text-success font-medium">FREE</span>
                        </div>
                        <div className="border-t border-border pt-3 mt-3">
                          <div className="flex justify-between text-2xl font-bold text-foreground">
                            <span>Total</span>
                            <span className="text-accent">₹{grandTotal.toFixed(0)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200 flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="font-medium text-green-800 text-sm">Secure Payment</p>
                          <p className="text-xs text-green-600">256-bit SSL</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200 flex items-center gap-3">
                        <Truck className="w-8 h-8 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-800 text-sm">Free Shipping</p>
                          <p className="text-xs text-blue-600">2-5 business days</p>
                        </div>
                      </div>
                    </div>

                    {/* Payment Buttons */}
                    <div className="space-y-3">
                      <PaymentButton
                        amount={grandTotal}
                        orderData={{
                          customerName: `${shippingForm.firstName} ${shippingForm.lastName}`,
                          customerEmail: shippingForm.email,
                          phone: shippingForm.phone,
                          address: shippingForm.address,
                          city: shippingForm.city,
                          pincode: shippingForm.pincode,
                          cart: cart,
                          addOnQuantities: addOnQuantities,
                          orderBumpSelections: orderBumpSelections,
                        }}
                        onValidation={() => {
                          if (cart.length === 0) {
                            toast({
                              title: "No Kit Selected",
                              description: "Please select at least one kit before proceeding with payment.",
                              variant: "destructive"
                            });
                            return false;
                          }
                          if (!isShippingFormComplete()) {
                            toast({
                              title: "Shipping Information Required",
                              description: "Please fill in all shipping address fields before proceeding with payment.",
                              variant: "destructive"
                            });
                            return false;
                          }
                          return true;
                        }}
                      />
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={() => setCurrentStep(2)}
                      >
                        Back to Offers
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
