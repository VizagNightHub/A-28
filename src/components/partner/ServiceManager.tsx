"use client";

import React, { useState } from "react";
import { SalonService } from "@/types/salon";
import { Plus, Trash2, Tag, Scissors } from "lucide-react";

interface ServiceManagerProps {
  services: SalonService[];
  onChange: (updated: SalonService[]) => void;
}

export default function ServiceManager({ services, onChange }: ServiceManagerProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<SalonService["category"]>("Haircut");
  const [price, setPrice] = useState("150");
  const [durationMins, setDurationMins] = useState("30");
  const [offerTag, setOfferTag] = useState("");

  const addService = () => {
    if (!name.trim()) return;
    const newItem: SalonService = {
      id: Date.now().toString(),
      name: name.trim(),
      category,
      price: Number(price) || 100,
      durationMins: Number(durationMins) || 20,
      isOffer: Boolean(offerTag.trim()),
      offerTag: offerTag.trim(),
    };
    onChange([...services, newItem]);
    setName("");
    setOfferTag("");
  };

  const removeService = (id: string) => {
    onChange(services.filter((s) => s.id !== id));
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#161922]/75 p-5 backdrop-blur-xl">
      <div className="mb-4 flex items-center gap-2">
        <Scissors className="h-5 w-5 text-[#D4AF37]" />
        <h3 className="text-base font-bold text-white">Services & Live Offers</h3>
      </div>

      {/* Add Service Form */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Service Name (e.g. Fade Haircut + Face Wash)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as SalonService["category"])}
          className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
        >
          <option value="Haircut">Haircut</option>
          <option value="Beard">Beard Styling</option>
          <option value="Facial">Face Wash / Facial</option>
          <option value="Combo">Grooming Combo</option>
          <option value="Other">Other Service</option>
        </select>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Price ₹"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
          <input
            type="number"
            placeholder="Mins"
            value={durationMins}
            onChange={(e) => setDurationMins(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <input
          type="text"
          placeholder="Optional Offer Tag (e.g. 20% OFF)"
          value={offerTag}
          onChange={(e) => setOfferTag(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#0A0B0E] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#00F5D4] focus:outline-none"
        />
      </div>

      <button
        type="button"
        onClick={addService}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F3E5AB] transition-all hover:bg-[#D4AF37]/25"
      >
        <Plus className="h-4 w-4" />
        Add to Menu
      </button>

      {/* Listed Services */}
      <div className="mt-4 space-y-2">
        {services.length === 0 ? (
          <p className="py-4 text-center text-xs text-zinc-500">
            No services added yet. Add Haircut, Beard, or Face Wash above.
          </p>
        ) : (
          services.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0A0B0E]/80 px-3.5 py-2.5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{item.name}</span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-zinc-300">
                    {item.category}
                  </span>
                  {item.offerTag && (
                    <span className="flex items-center gap-1 rounded-md bg-[#00F5D4]/15 px-2 py-0.5 text-[10px] font-bold text-[#00F5D4]">
                      <Tag className="h-2.5 w-2.5" />
                      {item.offerTag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-400">
                  ₹{item.price} • {item.durationMins} mins
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeService(item.id)}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
