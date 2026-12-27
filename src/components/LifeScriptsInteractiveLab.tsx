import React, { useState } from 'react';
import { motion } from 'motion/react';
import { playSoftThump } from '../utils/sound.ts';

type DriverId = 'be-perfect' | 'be-strong' | 'please-others' | 'try-hard' | 'hurry-up';

const BREATH_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface DriverLabItem {
  id: DriverId;
  label: string;
  driverVoice: string;
  permissionVoice: string;
  underlyingWeight: string;
  bodyShift: string;
}

const DRIVER_LAB_ITEMS: DriverLabItem[] = [
  {
    id: 'be-perfect',
    label: 'Be Perfect',
    driverVoice: '"If I make one slip, people will see I\'m not good enough."',
    permissionVoice: '"Good enough is genuinely enough. Mistakes are how humans learn."',
    underlyingWeight: 'Fear of criticism or getting it wrong',
    bodyShift: 'Jaw and shoulders dropping, breath moving lower into the belly',
  },
  {
    id: 'be-strong',
    label: 'Be Strong',
    driverVoice: '"Don\'t let anyone see you struggle. Sort it out on your own."',
    permissionVoice: '"I\'m allowed to feel worn out and ask someone I trust for a hand."',
    underlyingWeight: 'Fear of being a burden or looking weak',
    bodyShift: 'Letting the chest soften instead of bracing against every feeling',
  },
  {
    id: 'please-others',
    label: 'Please Others',
    driverVoice: '"Keep everyone happy first, even if I run myself into the ground."',
    permissionVoice: '"I can care about others and still say no when I\'m at capacity."',
    underlyingWeight: 'Fear of conflict or being left out',
    bodyShift: 'Noticing what you actually want before automatically saying yes',
  },
  {
    id: 'try-hard',
    label: 'Try Hard',
    driverVoice: '"If it feels easy, I haven\'t earned it. Keep pushing harder."',
    permissionVoice: '"I can finish things cleanly and let myself rest without guilt."',
    underlyingWeight: 'Fear of never quite measuring up',
    bodyShift: 'Stopping the frantic spinning and letting one task actually land',
  },
  {
    id: 'hurry-up',
    label: 'Hurry Up',
    driverVoice: '"Faster, next thing, don\'t slow down or everything will fall apart."',
    permissionVoice: '"I have time to take a breath and move at a human pace."',
    underlyingWeight: 'Fear of falling behind or missing out',
    bodyShift: 'Slowing the breath down so the nervous system registers safety',
  },
];

export const LifeScriptsInteractiveLab: React.FC = () => {
  const [activeDriverId, setActiveDriverId] = useState<DriverId>('be-perfect');
  const [grounding, setGrounding] = useState<number>(15); // 0 = treading water, 100 = solid ground

  const item = DRIVER_LAB_ITEMS.find((d) => d.id === activeDriverId) ?? DRIVER_LAB_ITEMS[0];
  const isGrounded = grounding >= 75;
  const ratio = grounding / 100;

  // Person rises smoothly from treading water (y=128) onto steady ground (y=68)
  const figureY = 128 - ratio * 56;
  // Waterline settles from choppy high (y=132) down to calm low (y=168)
  const waterY = 132 + ratio * 36;
  // Anchor weight opacity fades as Adult permission takes hold
  const weightOpacity = Math.max(0.18, 0.9 - ratio * 0.72);

  return (
    <section
      aria-label="Interactive Driver pressure to Adult permission lab"
      className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E4E4E7] space-y-5"
    >
      <div className="max-w-2xl space-y-2">
        <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717A] font-medium">
          DRIVER PRESSURE TO ADULT PERMISSION
        </p>
        <h2 className="text-[22px] sm:text-[26px] font-medium tracking-tight text-[#18181B]">
          Stepping out of the water onto solid ground.
        </h2>
        <p className="text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#52525B]">
          In Adrienne Lee&apos;s metaphor, drivers keep you frantically treading water above old injunctions. Pick a driver you recognise and drag the slider to feel the shift into Adult permission.
        </p>
      </div>

      <div className="rounded-3xl bg-white/80 border border-stone-200/90 p-5 sm:p-7 shadow-[0_8px_30px_rgba(24,24,27,0.04)] space-y-6">
        {/* Driver pills */}
        <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-stone-200/80">
          {DRIVER_LAB_ITEMS.map((d) => {
            const active = d.id === activeDriverId;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  playSoftThump('default');
                  setActiveDriverId(d.id);
                  setGrounding(15);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#18181B] text-[#FAF9F5]'
                    : 'bg-[#FAF9F5] text-stone-600 border border-stone-200 hover:text-[#18181B] hover:border-stone-300'
                }`}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Minimalist SVG Waterline & Grounding Diagram */}
          <div className="md:col-span-5 flex justify-center">
            <svg
              viewBox="0 0 260 220"
              className="w-full max-w-[260px] h-auto overflow-visible"
              role="img"
              aria-label="Animated waterline diagram showing shift from Driver pressure to Adult permission"
            >
              {/* Calm ground ledge appearing as grounding rises */}
              <motion.rect
                x="28"
                y="102"
                width="204"
                height="6"
                rx="3"
                animate={{
                  opacity: isGrounded ? 0.9 : 0.15 + ratio * 0.5,
                  fill: isGrounded ? '#2D5A43' : '#A8A29E',
                }}
                transition={{ duration: 0.4, ease: BREATH_EASE }}
              />

              {/* Water surface wave */}
              <motion.path
                animate={{
                  d: `M 20 ${waterY} Q 75 ${waterY - (10 - ratio * 8)} 130 ${waterY} T 240 ${waterY}`,
                  stroke: isGrounded ? '#A8A29E' : '#18181B',
                }}
                transition={{ duration: 0.35, ease: BREATH_EASE }}
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Subtle tether to old injunction weight below water */}
              <motion.line
                x1="130"
                y1={figureY + 18}
                x2="130"
                y2="184"
                stroke="#9A3412"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                animate={{ opacity: weightOpacity }}
                transition={{ duration: 0.3 }}
              />

              {/* Injunction weight block at bottom */}
              <motion.g animate={{ opacity: weightOpacity }} transition={{ duration: 0.3 }}>
                <rect
                  x="72"
                  y="184"
                  width="116"
                  height="24"
                  rx="8"
                  fill="#FAF9F5"
                  stroke="#9A3412"
                  strokeWidth="1.4"
                />
                <text x="130" y="200" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#9A3412">
                  OLD INJUNCTION
                </text>
              </motion.g>

              {/* Person node rising from water to solid ground */}
              <motion.g
                animate={{ y: figureY }}
                transition={{ duration: 0.4, ease: BREATH_EASE }}
              >
                <circle
                  cx="130"
                  cy="0"
                  r="18"
                  fill={isGrounded ? '#2D5A43' : '#18181B'}
                  style={{ transition: 'fill 300ms ease' }}
                />
                <text x="130" y="4.5" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#FAF9F5">
                  {isGrounded ? 'Adult' : 'You'}
                </text>
              </motion.g>

              {/* Top status label */}
              <text
                x="130"
                y="22"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={isGrounded ? '#2D5A43' : '#71717A'}
              >
                {isGrounded ? 'ADULT PERMISSION' : `DRIVEN BY: ${item.label.toUpperCase()}`}
              </text>
            </svg>
          </div>

          {/* Slider + Voice Shift Card */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#71717A]">
                <span>Treading water</span>
                <span className="text-[#18181B] font-semibold">
                  {isGrounded ? 'Solid ground' : `${grounding}% eased`}
                </span>
                <span>Adult permission</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={grounding}
                onChange={(e) => setGrounding(Number(e.target.value))}
                aria-label="Driver pressure to Adult permission slider"
                className="w-full accent-[#2D5A43] cursor-pointer"
              />
            </div>

            <div
              className={`p-4 rounded-2xl border space-y-2 transition-colors duration-300 ${
                isGrounded
                  ? 'bg-[#F0FDF4]/70 border-[#2D5A43]/30'
                  : 'bg-[#FAF9F5] border-stone-200/90'
              }`}
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#71717A]">
                {isGrounded ? 'Adult permission' : 'The driver voice'}
              </span>
              <p className="font-serif italic text-[17px] sm:text-[18.5px] leading-[1.5] text-[#18181B]">
                {isGrounded ? item.permissionVoice : item.driverVoice}
              </p>
            </div>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-stone-600">
              {isGrounded
                ? `In the body: ${item.bodyShift}.`
                : `What it is trying to outrun: ${item.underlyingWeight}.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
