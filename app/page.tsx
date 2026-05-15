"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Panel, OverlayCaption } from "@/components/FrameSequence";
import StackAnimator from '@/components/StackAnimator';
import WelcomeGate from "@/components/WelcomeGate";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StoryBlock from "@/components/StoryBlock";
import FrameSequence, { BIRYANI_BUILD, SPICE_BURST } from "@/components/FrameSequence";
import StatsStrip from "@/components/StatsStrip";
import BiryaniCompare from "@/components/BiryaniCompare";
import WatchFilm from "@/components/WatchFilm";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

// === IMAGE ASSIGNMENT MAP — edit to reshuffle ===
const IMAGES = {
  heroPlate:    '/images/media__1778812104015.jpg',
  cardDum:      '/images/media__1778812117531.jpg',
  cardFry:      '/images/media__1778812375761.jpg',
  cardMix:      '/images/media__1778812375864.jpg',
  compareDum:   '/images/media__1778812117531.jpg',
  compareFry:   '/images/media__1778812375761.jpg',
  compareMix:   '/images/media__1778812375864.jpg',
  filmPoster:   '/images/media__1778812104015.jpg',
  ctaBanner:    '/images/media__1778812117531.jpg',
};

// === BIRYANI BUILD — side panels (portrait, 60 frames) ===
const BIRYANI_BUILD_PANELS: Panel[] = [
  {
    fromProgress: 0.0,
    toProgress: 0.28,
    align: 'left',
    eyebrow: 'THE FOUNDATION',
    headline: 'Aged\nbasmati.',
    stat: { value: '24', unit: 'HR', label: 'grain soak' },
    body: 'Only Telangana-grown basmati, soaked overnight until each grain blooms to twice its size. The base is everything.',
  },
  {
    fromProgress: 0.25,
    toProgress: 0.55,
    align: 'right',
    eyebrow: 'THE MARINADE',
    headline: 'Hand-\nspiced.',
    stat: { value: '18', unit: '+', label: 'whole spices' },
    body: 'Eighteen whole spices, ground fresh each morning. No premix. No shortcut. Just a recipe that has never been written down.',
  },
  {
    fromProgress: 0.52,
    toProgress: 0.80,
    align: 'left',
    eyebrow: 'THE LAYERING',
    headline: 'Grain\nby grain.',
    body: 'Rice and chicken are layered by hand, never mixed. The steam does the work — slow, sealed, deliberate.',
  },
  {
    fromProgress: 0.78,
    toProgress: 1.0,
    align: 'center',
    eyebrow: 'THE RESULT',
    headline: 'Built grain\nby grain.',
    stat: { value: '90', unit: 'MIN', label: 'slow-coal cook time' },
    body: 'Sealed under dough. Cooked over slow coal. Opened only when it is ready — never a moment before.',
  },
];

// === BIRYANI BUILD — overlay captions ===
const BIRYANI_BUILD_CAPTIONS: OverlayCaption[] = [
  { fromProgress: 0.0,  toProgress: 0.22, text: 'The grain.' },
  { fromProgress: 0.22, toProgress: 0.48, text: 'The spice.' },
  { fromProgress: 0.48, toProgress: 0.74, text: 'The layer.' },
  { fromProgress: 0.74, toProgress: 1.0,  text: 'Built grain by grain.' },
];

// === SPICE BURST — side panels (landscape, 80 frames) ===
const SPICE_BURST_PANELS: Panel[] = [
  {
    fromProgress: 0.0,
    toProgress: 0.28,
    align: 'left',
    eyebrow: 'THE HEAT',
    headline: 'Andhra\nfire.',
    stat: { value: '5', unit: 'X', label: 'more chili than Hyderabad' },
    body: 'Andhra masala is not a spice blend — it is a statement. Dried red chilies, fresh curry leaves, and ghee so hot it smokes.',
  },
  {
    fromProgress: 0.25,
    toProgress: 0.55,
    align: 'right',
    eyebrow: 'THE METHOD',
    headline: 'Open\nflame.',
    stat: { value: '400', unit: '°C', label: 'pan temperature' },
    body: 'The open-flame fry is fast and violent. The chicken hits the pan at 400°C and the masala blooms in seconds — not minutes.',
  },
  {
    fromProgress: 0.52,
    toProgress: 0.80,
    align: 'left',
    eyebrow: 'THE COLLISION',
    headline: 'Dum\nmeets fry.',
    body: 'Two methods. Two philosophies. One plate. The Mix Biryani was born the day we stopped choosing between them.',
  },
  {
    fromProgress: 0.78,
    toProgress: 1.0,
    align: 'center',
    eyebrow: 'THE OBSESSION',
    headline: 'Only three.\nAlways three.',
    body: 'We do not serve sides. We do not offer specials. Three biryanis. Every day. Nothing more, nothing less.',
  },
];

// === SPICE BURST — overlay captions ===
const SPICE_BURST_CAPTIONS: OverlayCaption[] = [
  { fromProgress: 0.0,  toProgress: 0.22, text: 'The chili.' },
  { fromProgress: 0.22, toProgress: 0.48, text: 'The fire.' },
  { fromProgress: 0.48, toProgress: 0.74, text: 'The collision.' },
  { fromProgress: 0.74, toProgress: 1.0,  text: 'Born of fire.' },
];

const LazyFrameSequence = dynamic(() => import("@/components/FrameSequence"), { ssr: false });

export default function Home() {
  const [selectedDish, setSelectedDish] = useState("dum");
  const [cartCount, setCartCount] = useState(0);
  const [gateClosed, setGateClosed] = useState(false);
  const [showSpiceBurst, setShowSpiceBurst] = useState(false);
  const spiceBurstRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    import("gsap").then(({ default: gsap }) => {
      import("gsap/ScrollTrigger").then(({ default: ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
      });
    });
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowSpiceBurst(true);
          observer.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );

    if (spiceBurstRef.current) {
      observer.observe(spiceBurstRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <StackAnimator />
      <WelcomeGate isOpen={!gateClosed} onEnter={() => setGateClosed(true)} />
      <Header cartCount={cartCount} />

      <Hero key="hero" selectedDish={selectedDish} setSelectedDish={setSelectedDish} images={IMAGES} />
      <StoryBlock key="story" />
      <StatsStrip key="stats" />

      <div className="no-stack">
        <FrameSequence
          config={BIRYANI_BUILD}
          aspect="portrait"
          panels={BIRYANI_BUILD_PANELS}
          overlayCaptions={BIRYANI_BUILD_CAPTIONS}
        />
      </div>

      <BiryaniCompare key="compare" images={IMAGES} />

      <div className="no-stack" ref={spiceBurstRef}>
        {showSpiceBurst && (
          <LazyFrameSequence
            config={SPICE_BURST}
            aspect="landscape"
            scrub={2.5}
            panels={SPICE_BURST_PANELS}
            overlayCaptions={SPICE_BURST_CAPTIONS}
          />
        )}
      </div>

      <WatchFilm key="film" posterImage={IMAGES.filmPoster} />
      <CtaBanner key="cta" bannerImage={IMAGES.ctaBanner} />

      <div className="no-stack">
        <Footer />
      </div>
    </>
  );
}
