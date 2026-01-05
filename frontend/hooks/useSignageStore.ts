"use client";

import { useState, useCallback, useEffect } from 'react';

export interface AddOnQuantity {
  [key: string]: number;
}

export interface OrderBumpSelection {
  [key: string]: boolean;
}

export interface CartItem {
  id: string;
  kitId: string;
  materialId: string;
  signQuantities: { [key: string]: number };
  quantity: number;
  price: number;
}

export const useSignageStore = () => {
  const [selectedKitId, setSelectedKitId] = useState<string>("office");
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>("standard");
  const [signQuantities, setSignQuantities] = useState<{ [key: string]: number }>({});
  const [addOnQuantities, setAddOnQuantities] = useState<AddOnQuantity>({});
  const [orderBumpSelections, setOrderBumpSelections] = useState<OrderBumpSelection>({});
  const [cart, setCart] = useState<CartItem[]>([]);

  // Data from backend
  const [kits, setKits] = useState<any[]>([]);
  const [addOns, setAddOns] = useState<any[]>([]);
  const [orderBumps, setOrderBumps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fixed materials data
  const materials = [
    { id: 'sticker', name: 'Sticker', description: 'Flexible and friendly', priceMultiplier: 1 },
    { id: 'standard', name: 'Standard', description: 'Durable and affordable', priceMultiplier: 1.4 },
    { id: 'premium', name: 'Premium', description: 'High-quality with enhanced durability', priceMultiplier: 1.7 }
  ];

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [kitsResponse, addonsResponse, orderBumpsResponse] = await Promise.all([
          fetch('http://localhost:5001/api/categories'),
          fetch('http://localhost:5001/api/addons'),
          fetch('http://localhost:5001/api/addons/order-bumps')
        ]);

        if (!kitsResponse.ok || !addonsResponse.ok || !orderBumpsResponse.ok) {
          throw new Error('Failed to fetch data from backend');
        }

        const kitsData = await kitsResponse.json();
        const addonsData = await addonsResponse.json();
        const orderBumpsData = await orderBumpsResponse.json();

        setKits(kitsData.data || []);
        setAddOns(addonsData || []);
        setOrderBumps(orderBumpsData || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const selectedKit = kits.find(kit => kit.id === selectedKitId) || kits[0];
  const selectedMaterial = materials.find(m => m.id === selectedMaterialId) || materials[0];

  const updateAddOnQuantity = useCallback((addOnId: string, delta: number) => {
    setAddOnQuantities(prev => {
      const currentQty = prev[addOnId] || 0;
      const newQty = Math.max(0, Math.min(10, currentQty + delta));
      return { ...prev, [addOnId]: newQty };
    });
  }, []);

  const toggleOrderBump = useCallback((bumpId: string) => {
    setOrderBumpSelections(prev => ({
      ...prev,
      [bumpId]: !prev[bumpId]
    }));
  }, []);

  const updateSignQuantity = useCallback((signKey: string, quantity: number) => {
    setSignQuantities(prev => ({
      ...prev,
      [signKey]: Math.max(1, Math.min(100, quantity))
    }));
  }, []);

  const addToCart = useCallback(() => {
    if (!selectedKit) return;

    // Calculate base kit price based on selected material
    let kitPrice = 0;
    switch (selectedMaterial.id) {
      case "sticker":
        kitPrice = parseFloat(selectedKit.stickerkit_price || "0");
        break;
      case "standard":
        kitPrice = parseFloat(selectedKit.standardkit_price || "0");
        break;
      case "premium":
        kitPrice = parseFloat(selectedKit.premiumkit_price || "0");
        break;
      default:
        kitPrice = parseFloat(selectedKit.standardkit_price || "0");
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

    const totalPrice = kitPrice + extraSignsCost;

    const newCartItem: CartItem = {
      id: `${selectedKit.id}-${selectedMaterial.id}-${Date.now()}`,
      kitId: selectedKit.id,
      materialId: selectedMaterial.id,
      signQuantities: { ...signQuantities },
      quantity: 1,
      price: totalPrice
    };

    setCart(prev => [...prev, newCartItem]);

    // Reset sign quantities for next selection
    setSignQuantities({});
  }, [selectedKit, selectedMaterial, signQuantities]);

  const removeFromCart = useCallback((itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  }, []);

  const updateCartItemQuantity = useCallback((itemId: string, quantity: number) => {
    setCart(prev => prev.map(item =>
      item.id === itemId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    ));
  }, []);

  // Calculate totals
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const addOnsTotal = addOns.reduce((total, addon) => {
    const qty = addOnQuantities[addon.id] || 0;
    return total + (addon.price * qty);
  }, 0);

  const orderBumpsTotal = orderBumps.reduce((total, bump) => {
    return total + (orderBumpSelections[bump.id] ? bump.price : 0);
  }, 0);

  const grandTotal = cartTotal + addOnsTotal + orderBumpsTotal;

  return {
    // Selections
    selectedKitId,
    setSelectedKitId,
    selectedMaterialId,
    setSelectedMaterialId,
    signQuantities,
    updateSignQuantity,
    addOnQuantities,
    updateAddOnQuantity,
    orderBumpSelections,
    toggleOrderBump,

    // Cart
    cart,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,

    // Computed values
    selectedKit,
    selectedMaterial,

    // Totals
    cartTotal,
    addOnsTotal,
    orderBumpsTotal,
    grandTotal,

    // Data states
    kits,
    addOns,
    materials,
    orderBumps,
    loading,
    error,
  };
};
