import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, useMotionValue, useMotionValueEvent, animate, AnimatePresence } from 'framer-motion';
import { Home, Clock, MessageSquare, PieChart, User } from 'lucide-react';

// Layout constants for 5 slots
const NAV_W = 380;   // Bar width
const NAV_H = 72;    // Bar height
const BAR_R = 24;    // Bar corner radius
const CR = 28;       // Active-circle radius
const NR = 36;       // Notch half-width (slightly wider for smoothness)
const ND = CR;       // Notch depth
const SM = 14;       // Smoothing on notch entry/exit

const PAD_X = 20;
const SLOT = (NAV_W - PAD_X * 2) / 5; // Width of each icon slot (5 SLOTS NOW)

const SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 28,
  mass: 1,
};

const navItems = [
  { id: 'dashboard', path: '/dashboard', icon: Home },
  { id: 'history', path: '/history', icon: Clock },
  { id: 'chat', path: '/chat', icon: MessageSquare },
  { id: 'analytics', path: '/analytics', icon: PieChart },
  { id: 'settings', path: '/settings', icon: User },
];

function slotCX(i) {
  return PAD_X + SLOT * i + SLOT / 2;
}

function buildPath(nx) {
  const w = NAV_W, h = NAV_H, r = BAR_R;
  const minX = r + NR + SM + 2;
  const maxX = w - r - NR - SM - 2;
  const x = Math.max(minX, Math.min(maxX, nx));

  return [
    `M ${r} 0`,
    `L ${x - NR - SM} 0`,
    `C ${x - NR} 0 ${x - NR} ${ND} ${x} ${ND}`,
    `C ${x + NR} ${ND} ${x + NR} 0 ${x + NR + SM} 0`,
    `L ${w - r} 0`,
    `Q ${w} 0 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `Q ${w} ${h} ${w - r} ${h}`,
    `L ${r} ${h}`,
    `Q 0 ${h} 0 ${h - r}`,
    `L 0 ${r}`,
    `Q 0 0 ${r} 0 Z`,
  ].join(' ');
}

export default function MobileNav() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Find current active index based on path
  const currentIndex = navItems.findIndex(item => location.pathname === item.path);
  const activeIndex = currentIndex === -1 ? 0 : currentIndex;

  const notchX = useMotionValue(slotCX(activeIndex));
  const circleX = useMotionValue(slotCX(activeIndex));
  const pathRef = useRef(null);

  useMotionValueEvent(notchX, 'change', (x) => {
    pathRef.current?.setAttribute('d', buildPath(x));
  });

  useEffect(() => {
    const tx = slotCX(activeIndex);
    animate(notchX, tx, SPRING);
    animate(circleX, tx, SPRING);
  }, [activeIndex]);

  const TOTAL_H = NAV_H + CR;

  return (
    <div className="relative select-none z-[100]" style={{ width: NAV_W, height: TOTAL_H }}>
      {/* ── Bar (SVG with animated notch) ───────────────────────────────── */}
      <svg
        width={NAV_W}
        height={NAV_H}
        className="absolute bottom-0 left-0"
        style={{ overflow: 'visible', filter: 'drop-shadow(0 12px 36px rgba(0,0,0,0.3))' }}
      >
        <path
          ref={pathRef}
          d={buildPath(slotCX(activeIndex))}
          fill="#111111"
        />
      </svg>

      {/* ── Inactive icon buttons ────────────────────────────────────────── */}
      {navItems.map((item, i) => {
        const Icon = item.icon;
        const isActive = i === activeIndex;

        return (
          <button
            key={item.id}
            className="absolute flex items-center justify-center bg-transparent border-none outline-none cursor-pointer"
            style={{
              width: SLOT,
              height: NAV_H,
              bottom: 0,
              left: PAD_X + SLOT * i,
            }}
            onClick={() => navigate(item.path)}
          >
            <motion.div
              animate={{
                opacity: isActive ? 0 : 1,
                scale: isActive ? 0.4 : 1,
                y: isActive ? 10 : 0
              }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Icon size={22} color="#9CA3AF" strokeWidth={1.5} />
            </motion.div>
          </button>
        );
      })}

      {/* ── Active white circle ──────────────────────────────────────────── */}
      <motion.div
        className="absolute rounded-full flex items-center justify-center cursor-pointer bg-white shadow-xl"
        style={{
          width: CR * 2,
          height: CR * 2,
          top: 0,
          left: -CR,
          x: circleX,
        }}
        whileTap={{ scale: 0.9 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="flex items-center justify-center"
            initial={{ rotate: -130, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 130, scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            {(() => {
              const Icon = navItems[activeIndex].icon;
              return <Icon size={24} color="#111111" strokeWidth={2} />;
            })()}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
