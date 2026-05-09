

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X, Scan, ShoppingBag, Star, Loader2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { fetchProductById } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import ShoeExperience from "./ShoeExperience";

interface ARTryOnProps {
  isOpen: boolean;
  onClose: () => void;
  initialShoeId?: number;
}

export function ARTryOn({ isOpen, onClose, initialShoeId = 1 }: ARTryOnProps) {
  const { addToCart } = useCart();
  
  const { data: product, isLoading } = useQuery({
    queryKey: ['product', initialShoeId],
    queryFn: () => fetchProductById(initialShoeId),
    enabled: isOpen && !!initialShoeId,
  });

  if (!isOpen) return null;

  if (isLoading || !product) {
    return (
      <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center">
              <Scan className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-white">
                AR Try-On
                <span className="text-xs text-white/50 ml-2">3D Preview</span>
              </h2>
              <p className="text-xs text-white/40">
                {product.brand} — {product.name}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* 3D Shoe Preview */}
        <div className="flex-1 relative overflow-hidden">
          <ShoeExperience key={product.model} model={product.model} />

          {/* Interaction hint */}
          <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md rounded-xl px-3 py-2 text-xs text-white/60 border border-white/5">
            Drag to rotate • Scroll to zoom
          </div>
        </div>

        {/* Product Info Bar */}
        <div className="p-5 border-t border-white/10 bg-black/80 backdrop-blur-lg">
          <div className="flex items-start gap-4 mb-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-xl object-cover border border-white/10"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5">{product.brand}</p>
              <h3 className="text-white font-semibold text-sm">{product.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-accent text-accent" />
                  <span className="text-xs text-white/50">{product.rating} ({product.reviews})</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-white">₹{product.price.toLocaleString("en-IN")}</p>
              {product.originalPrice && (
                <p className="text-xs text-white/40 line-through">₹{product.originalPrice.toLocaleString("en-IN")}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 border-white/20 text-white hover:bg-white/10"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              variant="hero"
              className="flex-1"
              onClick={() => {
                addToCart({
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  image: product.image,
                });
                onClose();
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
