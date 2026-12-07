"use client";

import React from "react";
import { Power, Clock, Armchair } from "lucide-react";

interface ShopStatusSwitchProps {
  isOpen: boolean;
  waitMinutes: number;
  onToggleOpen: (val: boolean) => void;
  onChangeWait: (mins: number) => void;
}

export default function ShopStatusSwitch({
  isOpen,
  waitMinutes,
  onToggleOpen,
  onChangeWait,
}: ShopStatusSwitchProps) {
  const waitOptions = [0, 10, 20, 30, 45];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#161922]/75 p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all ${
              isOpen
                ? "border-[#00F5D4]/40 bg-[#00F5D4]/15 text-[#00F5D4] shadow-[0_0_20px_rgba(0,245,212,0.25)]"
                : "border-[#FF4D6D]/40 bg-[#FF4D6D]/15 text-[#FF4D6D]"
            }`}
          >
            <Power className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Live Shop Status
            </p>
            <h3 className="text-lg font-bold text-white">
              {isOpen ? "OPEN FOR BOOKINGS" : "SHOP CLOSED"}
            </h3>
          </div>
        </div>

        {/* Futuristic Pill Toggle */}
        <button
          type="button"
          onClick={() => onToggleOpen(!isOpen)}
          className={`relative h-9 w-16 rounded-full p-1 transition-all duration-300 ${
            isOpen
              ? "bg-gradient-to-r from-[#00F5D4] to-[#00BBF9] shadow-[0_0_18px_rgba(0,245,212,0.4)]"
              : "bg-zinc-800 border border-white/10"
          }`}
        >
          <span
            className={`block h-7 w-7 rounded-full bg-[#0A0B0E] shadow-md transition-transform duration-300 ${
              isOpen ? "translate-x-7" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Live Chair Wait-Time Selector */}
      {isOpen && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="mb-2.5 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-zinc-300">
              <Armchair className="h-4 w-4 text-[#D4AF37]" />
              Current Chair Wait Time
            </span>
            <span className="font-semibold text-[#00F5D4]">
              {waitMinutes === 0 ? "Chair Free Now" : `${waitMinutes} mins wait`}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {waitOptions.map((mins) => (
              <button
                key={mins}
                type="button"
                onClick={() => onChangeWait(mins)}
                className={`flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-bold transition-all ${
                  waitMinutes === mins
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] text-[#0A0B0E] shadow-md"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                }`}
              >
                <Clock className="h-3 w-3" />
                {mins === 0 ? "0m" : `${mins}m`}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
