/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Calculator, MessageSquare, Check, Layers, HardHat } from "lucide-react";
import { motion } from "motion/react";

export default function CostCalculator() {
  const [luas, setLuas] = useState<number>(100);
  const [lantai, setLantai] = useState<number>(2);
  const [material, setMaterial] = useState<"standard" | "medium" | "premium">("medium");

  const costConfig = {
    standard: {
      label: "Standard",
      pricePerM2: 3800000,
      description: "Dinding batako/bata ringan plester, lantai keramik, kusen aluminium lokal, atap baja ringan + genteng flat lokal.",
      materials: ["Lantai Keramik 40x40", "Cat Interior Standard", "Sanitair Lokal Premium", "Rangka Atap Baja Ringan C75"]
    },
    medium: {
      label: "Medium (Paling Populer)",
      pricePerM2: 5200000,
      description: "Dinding bata merah/hebel berkualitas tinggi, lantai granit tile 60x60, kusen aluminium powder coating, cat tahan cuaca premium.",
      materials: ["Lantai Granit Tile 60x60", "Cat Nippon Paint / Jotun", "Sanitair Toto/Setara", "Kusen Aluminium Alexindo / Setara"]
    },
    premium: {
      label: "Premium / Luxury",
      pricePerM2: 7500000,
      description: "Struktur beton mutu K-250 ke atas, lantai marmer/granit slab impor, kusen kayu jati/aluminium premium, smart lock system, sanitair mewah.",
      materials: ["Lantai Marmer / Granit Mewah", "Cat Jotun Majestic Premium", "Sanitair Toto Kohler / Setara", "Smart Home & Solid Wood Doors"]
    }
  };

  // Base rate calculation
  const baseRate = costConfig[material].pricePerM2;
  // Floor factor adjusting structure reinforcement cost slightly
  const floorFactor = lantai === 1 ? 1.0 : lantai === 2 ? 1.05 : 1.12;
  const estimatedRate = Math.round(baseRate * floorFactor);
  const totalCost = luas * estimatedRate;

  // Breakdown percentages
  const breakdown = [
    { name: "Pekerjaan Pondasi & Struktur Beton", percentage: 35, icon: Layers },
    { name: "Pekerjaan Arsitektural (Dinding, Lantai, Atap)", percentage: 30, icon: HardHat },
    { name: "Pekerjaan finishing & Sanitair", percentage: 20, icon: Check },
    { name: "Pekerjaan Elektrikal, Kusen & Pintu", percentage: 15, icon: Calculator },
  ];

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const getWaMessage = () => {
    const text = `Halo Umais Construction, saya ingin berkonsultasi mengenai pembangunan rumah baru dengan spesifikasi berikut:
- Luas Bangunan: ${luas} m²
- Jumlah Lantai: ${lantai} Lantai
- Kualitas Material: ${costConfig[material].label}
- Estimasi RAB Kasar: ${formatRupiah(totalCost)}

Mohon info ketersediaan jadwal untuk diskusi lebih lanjut dan survey lokasi. Terima kasih.`;
    return `https://wa.me/6285777106466?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-orange-600/10 rounded-xl text-orange-500 border border-orange-600/20">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-white uppercase">Kalkulator RAB Kasar</h3>
          <p className="text-zinc-400 text-xs mt-1">Estimasi cepat biaya pembangunan rumah tinggal impian Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input panel */}
        <div className="space-y-6">
          {/* Luas Bangunan Selector */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-zinc-300 font-medium text-sm">Luas Bangunan Total (m²)</label>
              <span className="text-orange-500 font-mono font-bold text-lg">{luas} m²</span>
            </div>
            <input
              type="range"
              min="30"
              max="500"
              step="5"
              value={luas}
              onChange={(e) => setLuas(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-600 focus:outline-none"
            />
            <div className="flex justify-between text-zinc-500 text-3xs font-mono mt-1">
              <span>30 m²</span>
              <span>150 m²</span>
              <span>300 m²</span>
              <span>500 m²</span>
            </div>
            <p className="text-zinc-500 text-3xs mt-1 italic">
              *Masukkan total luas seluruh lantai (contoh: 2 lantai masing-masing 50m² = isi 100m²).
            </p>
          </div>

          {/* Jumlah Lantai */}
          <div>
            <label className="block text-zinc-300 font-medium text-sm mb-2">Jumlah Lantai</label>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setLantai(val)}
                  className={`py-3 px-4 rounded-xl font-bold transition-all border text-xs ${
                    lantai === val
                      ? "bg-orange-600 border-orange-500 text-white shadow-lg"
                      : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  {val} Lantai
                </button>
              ))}
            </div>
          </div>

          {/* Kualitas Material */}
          <div>
            <label className="block text-zinc-300 font-medium text-sm mb-2">Kualitas Material & Finishing</label>
            <div className="space-y-2">
              {(["standard", "medium", "premium"] as const).map((spec) => {
                const isSelected = material === spec;
                return (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setMaterial(spec)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                      isSelected
                        ? "bg-orange-600/10 border-orange-500 text-white shadow-md"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800/40"
                    }`}
                  >
                    <div className={`mt-0.5 rounded-full p-1 flex items-center justify-center border ${
                      isSelected ? "bg-orange-600 border-orange-400 text-white" : "border-zinc-700 text-transparent"
                    }`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-zinc-200">{costConfig[spec].label}</span>
                        <span className="text-orange-500 font-mono text-xs font-semibold">
                          ~{formatRupiah(costConfig[spec].pricePerM2)} / m²
                        </span>
                      </div>
                      <p className={`text-3xs mt-1 leading-relaxed ${isSelected ? "text-zinc-300" : "text-zinc-500"}`}>
                        {costConfig[spec].description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results panel */}
        <div className="flex flex-col justify-between bg-zinc-950 border border-zinc-800 rounded-xl p-6">
          <div>
            <span className="text-zinc-500 text-xs font-mono font-medium tracking-wider uppercase">ESTIMASI TOTAL RENCANA ANGGARAN</span>
            <div className="mt-2">
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-orange-500 font-mono block">
                {formatRupiah(totalCost)}
              </span>
              <span className="text-zinc-400 text-xs mt-1 block">
                (Setara {formatRupiah(estimatedRate)} per m²)
              </span>
            </div>

            {/* Material Specific bullet items */}
            <div className="mt-6 border-t border-zinc-800 pt-5">
              <span className="text-zinc-400 text-xs font-semibold block mb-2">Spesifikasi Utama:</span>
              <div className="grid grid-cols-2 gap-2">
                {costConfig[material].materials.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-3xs text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="mt-6 border-t border-zinc-800 pt-5 space-y-3">
              <span className="text-zinc-400 text-xs font-semibold block">Estimasi Distribusi Anggaran:</span>
              <div className="space-y-2">
                {breakdown.map((item) => {
                  const itemValue = Math.round((totalCost * item.percentage) / 100);
                  const Icon = item.icon;
                  return (
                    <div key={item.name} className="flex items-center justify-between text-3xs">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Icon className="w-3.5 h-3.5 text-orange-500/80" />
                        <span>{item.name} ({item.percentage}%)</span>
                      </div>
                      <span className="font-semibold font-mono text-zinc-300">{formatRupiah(itemValue)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-850 pt-5">
            <p className="text-4xs text-zinc-500 text-center leading-relaxed mb-4">
              *Nilai di atas merupakan estimasi kasar awal (Rencana Anggaran Biaya Kasar). Biaya sebenarnya dipengaruhi oleh kondisi tanah lapangan, ketersediaan sirkulasi utilitas, serta spesifikasi detail material yang ditandatangani di kontrak kerja sama.
            </p>
            <a
              href={getWaMessage()}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 w-full py-4 bg-orange-600 hover:bg-orange-750 text-white rounded-xl text-sm font-bold tracking-wider transition-all shadow-lg hover:shadow-orange-700/20 uppercase"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Dapatkan Penawaran Resmi & Survey Gratis →</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
