"use client";

import { useState, useCallback, useEffect } from 'react';

export interface AddOnQuantity {
  [key: string]: number;
}

export interface OrderBumpSelection {
  [key: string]: boolean;
}

export const useSignageStore = () => {
  const [selectedKitId, setSelectedKitId] = useState<string>("office");
  const [selectedMaterialId, setSelectedMaterialId] = useState<string>("standard");
  const [addOnQuantities, setAddOnQuantities] = useState<AddOnQuantity>({});
  const [orderBumpSelections, setOrderBumpSelections] = useState<OrderBumpSelection>({});

  // Data from backend
  const [kits, setKits] = useState<any[]>([]);
  const [addOns, setAddOns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fixed materials data
  const materials = [
    { id: 'sticker', name: 'Sticker', description: 'Flexible and friendly', priceMultiplier: 1 },
    { id: 'standard', name: 'Standard', description: 'Durable and affordable', priceMultiplier: 1.4 },
    { id: 'premium', name: 'Premium', description: 'High-quality with enhanced durability', priceMultiplier: 1.7 }
  ];

  // Fixed order bumps data
  const orderBumps = [
    { id: 'heavyDutyTape', name: 'Heavy Duty Tape', price: 199 },
    { id: 'extraDoorHangers', name: 'Extra Door Hangers (Pack of 10)', price: 299 }
  ];

  // Fetch data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [kitsResponse, addonsResponse] = await Promise.all([
          fetch('http://localhost:5001/api/categories'),
          fetch('http://localhost:5001/api/addons')
        ]);

        if (!kitsResponse.ok || !addonsResponse.ok) {
          throw new Error('Failed to fetch data from backend');
        }

        const kitsData = await kitsResponse.json();
        const addonsData = await addonsResponse.json();

        setKits(kitsData.data || []);
        setAddOns(addonsData || []);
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

  // Calculate totals
  const basePrice = 1000 * selectedMaterial.priceMultiplier; // Fixed base price

  const addOnsTotal = addOns.reduce((total, addon) => {
    const qty = addOnQuantities[addon.id] || 0;
    return total + (addon.price * qty);
  }, 0);

  const orderBumpsTotal = orderBumps.reduce((total, bump) => {
    return total + (orderBumpSelections[bump.id] ? bump.price : 0);
  }, 0);

  const grandTotal = basePrice + addOnsTotal + orderBumpsTotal;

  return {
    // Selections
    selectedKitId,
    setSelectedKitId,
    selectedMaterialId,
    setSelectedMaterialId,
    addOnQuantities,
    updateAddOnQuantity,
    orderBumpSelections,
    toggleOrderBump,

    // Computed values
    selectedKit,
    selectedMaterial,

    // Totals
    basePrice,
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
