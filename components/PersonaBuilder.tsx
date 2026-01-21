"use client";

import { useMemo, useState } from "react";
import { buildPersonaState, buildPosts, PersonaState } from "@/lib/generateContent";
import { personaPresets } from "@/lib/presets";

type PersonaBuilderProps = {
  onPersonaChange?: (persona: PersonaState, posts: ReturnType<typeof buildPosts>) => void;
};

const voices: PersonaState["voice"][] = ["visionary", "playful", "grounded"];
const platforms: PersonaState["platform"][] = ["TikTok", "Instagram", "YouTube Shorts", "Twitch"];
const goals: PersonaState["goal"][] = ["launch", "hype", "convert"];

export default function PersonaBuilder({ onPersonaChange }: PersonaBuilderProps) {
  const [persona, setPersona] = useState(() => buildPersonaState(personaPresets[0].id));

  const posts = useMemo(() => buildPosts(persona), [persona]);

  const updatePersona = <K extends keyof PersonaState>(key: K, value: PersonaState[K]) => {
    const nextPersona = { ...persona, [key]: value } as PersonaState;
    setPersona(nextPersona);
    onPersonaChange?.(nextPersona, buildPosts(nextPersona));
  };

  return (
    <section id="build" className="space-y-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="section-heading">Design your influencer DNA</h2>
          <p className="section-subtitle mt-2 max-w-2xl">
            Blend voice, energy, and channel strategy. Every adjustment updates campaign assets instantly so you can ship faster.
          </p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm text-white/70">
          Response latency: <span className="text-neon-blue">280ms</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-midnight/70 p-6">
            <h3 className="text-sm uppercase tracking-[0.3em] text-white/60">Choose a narrative orbit</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {personaPresets.map((preset) => {
                const active = persona.preset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => updatePersona("preset", preset)}
                    className={`group flex h-full flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-neon-blue/70 bg-gradient-to-br from-white/10 to-transparent shadow-lg shadow-neon-blue/30"
                        : "border-white/10 bg-white/5 hover:border-neon-blue/40 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl text-white">{preset.name}</span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                        {preset.tone}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-white/70">{preset.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {preset.hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-midnight/70 p-6">
              <label className="text-sm uppercase tracking-[0.3em] text-white/60">Voice signature</label>
              <div className="mt-4 flex flex-wrap gap-3">
                {voices.map((voice) => {
                  const active = persona.voice === voice;
                  return (
                    <button
                      key={voice}
                      onClick={() => updatePersona("voice", voice)}
                      className={`rounded-full px-4 py-2 text-sm capitalize transition ${
                        active
                          ? "bg-gradient-to-r from-neon-pink to-neon-blue text-white shadow shadow-neon-blue/40"
                          : "border border-white/10 text-white/70 hover:border-neon-blue/40 hover:text-neon-blue"
                      }`}
                    >
                      {voice}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-midnight/70 p-6">
              <label className="text-sm uppercase tracking-[0.3em] text-white/60">Energy output</label>
              <div className="mt-6 flex items-center gap-4">
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={persona.energy}
                  onChange={(event) => updatePersona("energy", Number(event.target.value))}
                  className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue"
                />
                <span className="font-display text-2xl text-neon-blue">{persona.energy}</span>
              </div>
              <p className="mt-4 text-sm text-white/60">
                Calibrate intensity from ambient whispers to arena-shaking hype.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-midnight/70 p-6">
              <label className="text-sm uppercase tracking-[0.3em] text-white/60">Primary channel</label>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {platforms.map((platform) => {
                  const active = persona.platform === platform;
                  return (
                    <button
                      key={platform}
                      onClick={() => updatePersona("platform", platform)}
                      className={`rounded-xl px-4 py-3 text-sm transition ${
                        active
                          ? "bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow shadow-neon-blue/40"
                          : "border border-white/10 text-white/70 hover:border-neon-blue/40 hover:text-neon-blue"
                      }`}
                    >
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-midnight/70 p-6">
              <label className="text-sm uppercase tracking-[0.3em] text-white/60">Campaign objective</label>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {goals.map((goal) => {
                  const active = persona.goal === goal;
                  return (
                    <button
                      key={goal}
                      onClick={() => updatePersona("goal", goal)}
                      className={`rounded-xl px-4 py-3 text-sm capitalize transition ${
                        active
                          ? "bg-gradient-to-r from-neon-pink to-neon-lime text-white shadow shadow-neon-pink/40"
                          : "border border-white/10 text-white/70 hover:border-neon-pink/40 hover:text-neon-pink"
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-neon-blue/40 bg-midnight/70 p-6 shadow-lg shadow-neon-blue/20">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl text-white">Persona snapshot</h3>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase text-white/60">Live</span>
            </div>
            <p className="mt-4 text-sm text-white/70">{persona.preset.description}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li>
                <span className="text-white/50">Tone:</span> {persona.preset.tone}
              </li>
              <li>
                <span className="text-white/50">Voice:</span> {persona.voice}
              </li>
              <li>
                <span className="text-white/50">Primary channel:</span> {persona.platform}
              </li>
              <li>
                <span className="text-white/50">Objective:</span> {persona.goal}
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <h4 className="font-semibold text-white">Signature strengths</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                {persona.preset.strengths.map((strength) => (
                  <li key={strength}>• {strength}</li>
                ))}
              </ul>
            </div>
          </div>

          <div
            id="content"
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-6 shadow-inner"
          >
            <h3 className="font-display text-xl text-white">Instant content deck</h3>
            <p className="mt-1 text-sm text-white/60">Scripts auto-adapt every tweak you make above.</p>
            <div className="mt-4 space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm uppercase tracking-[0.3em] text-white/50">{post.label}</span>
                    <div className="flex items-center gap-3 text-xs text-white/50">
                      <span>Retention {post.metrics.retention}%</span>
                      <span>Share {post.metrics.shareRate}%</span>
                      <span>CTA {post.metrics.cta}%</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/80">{post.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
