"use client";

import { HeroSection } from "@/components/HeroSection";
import { KitSelector } from "@/components/KitSelector";
import { AddOnsSection } from "@/components/AddOnsSection";
import { CheckoutSection } from "@/components/CheckoutSection";
import { Header } from "@/components/Header";
import { useSignageStore } from "@/hooks/useSignageStore";
import Footer from "@/components/Footer";

export default function Home() {
  const {
    selectedKitId,
    setSelectedKitId,
    selectedMaterialId,
    setSelectedMaterialId,
    addOnQuantities,
    updateAddOnQuantity,
    orderBumpSelections,
    toggleOrderBump,
    selectedKit,
    basePrice,
    addOnsTotal,
    orderBumpsTotal,
    grandTotal,
    kits,
    materials,
    addOns,
    orderBumps,
    loading,
    error,
  } = useSignageStore();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading signage data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading data: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}

        <Header grandTotal={grandTotal} />

        {/* Hero Section */}
        <HeroSection />

        {/* Kit Selector */}
        <KitSelector
          selectedKitId={selectedKitId}
          setSelectedKitId={setSelectedKitId}
          selectedMaterialId={selectedMaterialId}
          setSelectedMaterialId={setSelectedMaterialId}
          basePrice={basePrice}
          kits={kits}
          materials={materials}
        />

        {/* Add-ons Section */}
        <AddOnsSection
          addOnQuantities={addOnQuantities}
          updateAddOnQuantity={updateAddOnQuantity}
          addOnsTotal={addOnsTotal}
        />

        {/* Checkout Section */}
        <CheckoutSection
          selectedKit={selectedKit}
          selectedMaterialId={selectedMaterialId}
          addOnQuantities={addOnQuantities}
          orderBumpSelections={orderBumpSelections}
          toggleOrderBump={toggleOrderBump}
          basePrice={basePrice}
          addOnsTotal={addOnsTotal}
          orderBumpsTotal={orderBumpsTotal}
          grandTotal={grandTotal}
          materials={materials}
          addOns={addOns}
          orderBumps={orderBumps}
        />

        {/* Footer */}
       <Footer/>
      </div>
    </>
  );
}
