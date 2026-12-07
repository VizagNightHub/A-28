"use client";

import React, { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import { SalonProfile } from "@/types/salon";
import { getDistanceKm } from "@/lib/geo";
import BookingModal from "@/components/customer/BookingModal";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Navigation,
  Tag,
  Scissors,
} from "lucide-react";

export default function CustomerHomePage() {
  const [salons, setSalons] = useState<(SalonProfile & { distanceKm?: number })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchArea, setSearchArea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [onlyWithin1Km, setOnlyWithin1Km] = useState(true);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationLabel, setLocationLabel] = useState("Tap GPS for 1 km");
  const [selectedSalon, setSelectedSalon] = useState<SalonProfile | null>(null);

  const categories = ["Haircut", "Beard", "Facial", "Combo"];

  useEffect(() => {
    const fetchSalons = async () => {
      try {
        const snap = await getDocs(collection(db, "salons"));
        const list: SalonProfile[] = [];
        snap.forEach((doc) => {
          list.push({ id: doc.id, ...(doc.data() as SalonProfile) });
        });
        setSalons(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSalons();
  }, []);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocationLabel("GPS Unavailable");
      return;
    }
    setLocationLabel("Locating...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setOnlyWithin1Km(true);
        setLocationLabel("Within 1 km • GPS On");
      },
      () => {
        setLocationLabel("All Areas (GPS Off)");
        setOnlyWithin1Km(false);
      }
    );
  };

  const filteredSalons = salons
    .map((s) => ({
      ...s,
      distanceKm: userCoords
        ? getDistanceKm(userCoords.lat, userCoords.lng, s.latitude, s.longitude)
        : undefined,
    }))
    .filter((s) => {
      if (searchArea.trim()) {
        const q = searchArea.toLowerCase();
        const matchText =
          s.areaName.toLowerCase().includes(q) ||
          s.shopName.toLowerCase().includes(q) ||
          s.address.toLowerCase().includes(q);
        if (!matchText) return false;
      }
      if (selectedCategory !== "All") {
        const hasCat = s.services.some((srv) => srv.category === selectedCategory);
        if (!hasCat) return false;
      }
      if (onlyWithin1Km && userCoords && s.distanceKm !== undefined) {
        return s.distanceKm <= 1.0;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.subscriptionTier === "featured" && b.subscriptionTier !== "featured") return -1;
      if (b.subscriptionTier === "featured" && a.subscriptionTier !== "featured") return 1;
      return (a.distanceKm ?? 99) - (b.distanceKm ?? 99);
    });

  const exclusiveDeals = filteredSalons.flatMap((salon) =>
    salon.services
      .filter((srv) => srv.offerTag)
      .map((srv) => ({ salon, service: srv }))
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Top Location & Search Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-[#101828] dark:text-white">
              Nearby Grooming
            </h1>
            <p className="text-xs text-[#475467] dark:text-zinc-400">
              Free slot booking • Zero platform fee
            </p>
          </div>
          <button
            onClick={detectLocation}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E7EC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#101828] hover:border-[#5B21B6] dark:border-[#2A2E40] dark:bg-[#161821] dark:text-zinc-200 dark:hover:border-[#8B5CF6]"
          >
            <Navigation className="h-3.5 w-3.5 text-[#5B21B6] dark:text-[#8B5CF6]" />
            {locationLabel}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#667085]" />
            <input
              type="text"
              placeholder="Search area, salon, or service (e.g. KPHB, Vizag)..."
              value={searchArea}
              onChange={(e) => setSearchArea(e.target.value)}
              className="w-full rounded-xl border border-[#E4E7EC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#101828] placeholder-[#667085] focus:border-[#5B21B6] focus:outline-none dark:border-[#2A2E40] dark:bg-[#161821] dark:text-white dark:focus:border-[#8B5CF6]"
            />
          </div>
          {userCoords && (
            <button
              onClick={() => setOnlyWithin1Km(!onlyWithin1Km)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                onlyWithin1Km
                  ? "border-[#5B21B6] bg-[#5B21B6] text-white dark:border-[#7C3AED] dark:bg-[#7C3AED]"
                  : "border-[#E4E7EC] bg-white text-[#475467] dark:border-[#2A2E40] dark:bg-[#161821] dark:text-zinc-300"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {onlyWithin1Km ? "≤ 1 km" : "All"}
            </button>
          )}
        </div>
      </div>

      {/* Section 1: Live Chair Availability */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#475467] dark:text-zinc-400">
            Live Chair Availability
          </h2>
          <span className="text-xs font-semibold text-[#5B21B6] dark:text-[#A78BFA]">
            {filteredSalons.length} shops found
          </span>
        </div>

        {loading ? (
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-8 text-center text-sm text-[#475467] dark:border-[#242736] dark:bg-[#161821] dark:text-zinc-400">
            Loading nearby salons...
          </div>
        ) : filteredSalons.length === 0 ? (
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-8 text-center dark:border-[#242736] dark:bg-[#161821]">
            <p className="text-sm font-bold text-[#101828] dark:text-white">
              No salons in this filter yet
            </p>
            <p className="mt-1 text-xs text-[#475467] dark:text-zinc-400">
              Tap <span className="font-semibold text-[#5B21B6] dark:text-[#A78BFA]">Salon</span> in the top bar to add your first test shop, or clear the search filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSalons.map((salon) => (
              <div
                key={salon.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-4 transition-colors hover:border-[#5B21B6]/50 dark:border-[#242736] dark:bg-[#161821] dark:hover:border-[#8B5CF6]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        salon.isOpen
                          ? "bg-[#ECFDF3] text-[#027A48] dark:bg-emerald-950/60 dark:text-emerald-400"
                          : "bg-[#FEF3F2] text-[#B42318] dark:bg-rose-950/60 dark:text-rose-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          salon.isOpen ? "bg-[#12B76A]" : "bg-[#F04438]"
                        }`}
                      />
                      {salon.isOpen ? "Live Online" : "Closed"}
                    </span>

                    <span className="text-xs font-medium text-[#475467] dark:text-zinc-400">
                      {salon.distanceKm !== undefined ? `${salon.distanceKm} km` : salon.areaName}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#101828] dark:text-white">
                    {salon.shopName}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[#475467] dark:text-zinc-400">
                    <MapPin className="h-3 w-3 text-[#667085]" />
                    {salon.areaName} • {salon.openTime}–{salon.closeTime}
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="rounded-lg border border-[#E4E7EC] bg-[#F6F7FB] px-2.5 py-1 text-xs font-semibold text-[#101828] dark:border-[#2A2E40] dark:bg-[#0D0E12] dark:text-zinc-200">
                      {salon.totalChairs} Chairs •{" "}
                      {salon.waitMinutes === 0 ? "Free Now" : `${salon.waitMinutes}m wait`}
                    </span>
                    {salon.subscriptionTier === "featured" && (
                      <span className="rounded-lg bg-[#F3E8FF] px-2 py-1 text-[11px] font-bold text-[#5B21B6] dark:bg-purple-950/70 dark:text-purple-300">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <button
                  disabled={!salon.isOpen}
                  onClick={() => setSelectedSalon(salon)}
                  className="mt-4 w-full rounded-xl bg-[#5B21B6] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4C1D95] disabled:cursor-not-allowed disabled:bg-[#E4E7EC] disabled:text-[#98A2B3] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] dark:disabled:bg-[#242736] dark:disabled:text-zinc-600"
                >
                  {salon.isOpen ? "Book Free Slot" : "Closed"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Exclusive Deals */}
      {exclusiveDeals.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#475467] dark:text-zinc-400">
            Exclusive Deals
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {exclusiveDeals.map(({ salon, service }) => (
              <div
                key={`${salon.id}-${service.id}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-4 dark:border-[#242736] dark:bg-[#161821]"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#F3E8FF] px-2 py-0.5 text-[11px] font-bold text-[#5B21B6] dark:bg-purple-950/70 dark:text-purple-300">
                    <Tag className="h-3 w-3" /> {service.offerTag}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-[#101828] dark:text-white">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#475467] dark:text-zinc-400">{salon.shopName}</p>
                  <p className="mt-1 text-sm font-extrabold text-[#5B21B6] dark:text-[#A78BFA]">
                    ₹{service.price}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSalon(salon)}
                  className="shrink-0 rounded-xl bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Explore Services */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#475467] dark:text-zinc-400">
            Explore Services
          </h2>
          {selectedCategory !== "All" && (
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-xs font-semibold text-[#5B21B6] dark:text-[#A78BFA]"
            >
              Show All
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(active ? "All" : cat)}
                className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#5B21B6] bg-[#F3E8FF] text-[#101828] dark:border-[#8B5CF6] dark:bg-[#2E1065]/50 dark:text-white"
                    : "border-[#E4E7EC] bg-white text-[#475467] hover:border-[#D0D5DD] dark:border-[#242736] dark:bg-[#161821] dark:text-zinc-300"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    active
                      ? "bg-[#5B21B6] text-white dark:bg-[#7C3AED]"
                      : "bg-[#F2F4F7] text-[#667085] dark:bg-[#0D0E12] dark:text-zinc-400"
                  }`}
                >
                  <Scissors className="h-3 w-3" />
                </span>
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      {selectedSalon && (
        <BookingModal
          salon={selectedSalon}
          onClose={() => setSelectedSalon(null)}
        />
      )}
    </div>
  );
}
