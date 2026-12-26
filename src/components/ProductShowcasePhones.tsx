"use client";

import { useState } from "react";
import { product } from "@/lib/site";
import Icon from "./Icon";

type Mode = "workers" | "hirers";
type TradeFilter =
  | "All"
  | "Mason"
  | "Carpenter"
  | "Painter"
  | "Welder"
  | "Plumber"
  | "Electrician";

const sampleJobs = [
  {
    id: "1",
    title: "Wall Plaster & Brickwork",
    trade: "Mason" as const,
    meta: "Monday · 4 workers",
    tag: "Daily wage",
    icon: "layers",
  },
  {
    id: "2",
    title: "Door Frames & Woodwork",
    trade: "Carpenter" as const,
    meta: "This week · 2 workers",
    tag: "Contract",
    icon: "hammer",
  },
  {
    id: "3",
    title: "Interior Wall Painting",
    trade: "Painter" as const,
    meta: "Flexible · 2 workers",
    tag: "Contract",
    icon: "paintBrush",
  },
  {
    id: "4",
    title: "Steel Gate Fabrication",
    trade: "Welder" as const,
    meta: "This week · 1 worker",
    tag: "One-time",
    icon: "flame",
  },
  {
    id: "5",
    title: "Bathroom Pipe & Tank Repair",
    trade: "Plumber" as const,
    meta: "Today · 1 worker",
    tag: "Urgent",
    icon: "wrench",
  },
  {
    id: "6",
    title: "House Wiring & Panel Upgrade",
    trade: "Electrician" as const,
    meta: "This week · 2 workers",
    tag: "Contract",
    icon: "zap",
  },
];

const postTrades = [
  { name: "Mason", icon: "layers", task: "Boundary wall brickwork & plaster" },
  { name: "Carpenter", icon: "hammer", task: "Install wooden door frames" },
  { name: "Painter", icon: "paintBrush", task: "Two-coat interior wall finish" },
  { name: "Welder", icon: "flame", task: "Sliding steel gate fabrication" },
  { name: "Plumber", icon: "wrench", task: "Fix leaking kitchen pipe" },
  { name: "Electrician", icon: "zap", task: "Home wiring & switch panel" },
] as const;

export default function ProductShowcasePhones() {
  const [mode, setMode] = useState<Mode>("workers");
  const [trade, setTrade] = useState<TradeFilter>("All");
  const [applied, setApplied] = useState<string[]>([]);
  const [selectedTrade, setSelectedTrade] = useState<string>("Mason");
  const [posted, setPosted] = useState(false);

  const visibleJobs = (
    trade === "All" ? sampleJobs : sampleJobs.filter((j) => j.trade === trade)
  ).slice(0, 3);

  const selectedTask =
    postTrades.find((t) => t.name === selectedTrade)?.task ??
    "General site work";

  const toggleApply = (id: string) => {
    setApplied((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDemoPost = () => {
    setPosted(true);
    window.setTimeout(() => setPosted(false), 2200);
  };

  return (
    <div className="space-y-8">
      {/* Calm Centered Role Switcher */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Preview Work Hands experience"
          className="inline-flex rounded-full border border-line bg-surface p-1 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "workers"}
            onClick={() => setMode("workers")}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-300 ${
              mode === "workers"
                ? "bg-wh-navy text-white shadow-sm"
                : "text-slate-600 hover:text-wh-navy"
            }`}
          >
            Find Jobs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "hirers"}
            onClick={() => setMode("hirers")}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-300 ${
              mode === "hirers"
                ? "bg-wh-blue text-white shadow-sm"
                : "text-slate-600 hover:text-wh-navy"
            }`}
          >
            Post a Job
          </button>
        </div>
      </div>

      {/* Editorial Stage: Photorealistic Backdrop + Twin Sleek Floating Phones */}
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-wh-navy shadow-[0_36px_90px_-34px_rgba(0,28,68,0.42)]">
        {/* Background Editorial Photo */}
        <img
          src="/images/work-hands-scene.jpg"
          alt="Construction workbench with copper plumbing fittings, electrical connectors, blueprints, and safety helmet"
          width={1200}
          height={900}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55 transition-transform duration-700"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(0,28,68,0.88)_0%,rgba(0,28,68,0.52)_50%,rgba(0,28,68,0.78)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-wh-blue/25 blur-3xl"
        />

        {/* Composition Container */}
        <div className="relative z-10 flex min-h-[540px] flex-col items-center justify-center gap-12 px-6 py-14 sm:px-10 md:py-16 lg:flex-row lg:justify-between lg:px-16">
          {/* Calm Editorial Left Copy */}
          <div className="max-w-sm text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-blue-100 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-wh-blue" />
              One of our products
            </span>

            <h3 className="mt-5 text-2xl font-semibold leading-[1.15] tracking-[-0.025em] text-white sm:text-[32px]">
              {mode === "workers"
                ? "Local trade jobs, right in your hand."
                : "Hire a trusted worker in a few taps."}
            </h3>

            <p className="mt-3.5 text-[15px] leading-relaxed text-blue-100/85">
              {mode === "workers"
                ? "Construction workers across every skilled trade browse clear jobs nearby and apply directly."
                : "Choose any trade, share what needs doing, and connect directly with skilled workers nearby."}
            </p>

            <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-blue-200/70">
              Preview · Illustrative listings
            </p>
          </div>

          {/* Twin Floating iPhone-Style Mockups */}
          <div className="relative flex w-full max-w-[540px] items-center justify-center py-2">
            {/* Phone A: Find Jobs */}
            <div
              onClick={() => setMode("workers")}
              className={`relative w-[268px] cursor-pointer rounded-[2.6rem] border-[6px] border-[#111c33] bg-white shadow-[0_30px_70px_-15px_rgba(0,0,0,0.55)] transition-all duration-500 ease-out sm:w-[286px] ${
                mode === "workers"
                  ? "z-20 scale-100 opacity-100 lg:-translate-x-8 lg:-rotate-1"
                  : "z-10 hidden -translate-x-10 scale-[0.88] opacity-75 lg:block lg:-rotate-3"
              }`}
            >
              {/* Notch / Dynamic Island */}
              <div className="flex justify-center pt-2.5 pb-1">
                <span className="h-4 w-20 rounded-full bg-[#0a1326]" />
              </div>

              <div className="px-4 pb-5 pt-2">
                {/* Screen Header */}
                <div className="flex items-center justify-between">
                  <img
                    src={product.logo}
                    alt="Work Hands"
                    width={product.logoWidth}
                    height={product.logoHeight}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-surface text-wh-navy">
                    <Icon name="search" className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Filter Pills */}
                <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {(
                    [
                      "All",
                      "Mason",
                      "Carpenter",
                      "Painter",
                      "Welder",
                      "Plumber",
                      "Electrician",
                    ] as TradeFilter[]
                  ).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTrade(t);
                      }}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold transition ${
                        trade === t
                          ? "bg-wh-blue text-white"
                          : "bg-surface text-slate-600 hover:bg-wh-soft"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                {/* Clean Job Cards */}
                <div className="mt-3.5 space-y-2.5">
                  {visibleJobs.map((job) => {
                    const isApplied = applied.includes(job.id);
                    return (
                      <div
                        key={job.id}
                        className="rounded-2xl border border-line bg-[#fafcff] p-3 transition hover:border-wh-line"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-wh-soft text-wh-blue">
                            <Icon name={job.icon} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12px] font-semibold text-wh-navy">
                              {job.title}
                            </p>
                            <p className="mt-0.5 text-[10.5px] text-slate-500">
                              {job.meta}
                            </p>
                          </div>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between">
                          <span className="rounded-full bg-white px-2 py-0.5 text-[9.5px] font-medium text-slate-500 ring-1 ring-line">
                            {job.tag}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleApply(job.id);
                            }}
                            className={`rounded-full px-3 py-1 text-[10px] font-semibold transition ${
                              isApplied
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-wh-navy text-white hover:bg-wh-blue"
                            }`}
                          >
                            {isApplied ? "Applied ✓" : "Apply"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Phone B: Post a Job */}
            <div
              onClick={() => setMode("hirers")}
              className={`relative w-[268px] cursor-pointer rounded-[2.6rem] border-[6px] border-[#111c33] bg-white shadow-[0_30px_70px_-15px_rgba(0,0,0,0.55)] transition-all duration-500 ease-out sm:w-[286px] lg:absolute lg:right-0 ${
                mode === "hirers"
                  ? "z-20 scale-100 opacity-100 lg:-translate-x-8 lg:rotate-1"
                  : "z-10 hidden scale-[0.88] opacity-80 lg:block lg:translate-x-4 lg:rotate-3"
              }`}
            >
              <div className="flex justify-center pt-2.5 pb-1">
                <span className="h-4 w-20 rounded-full bg-[#0a1326]" />
              </div>

              <div className="px-4 pb-5 pt-2">
                <div className="flex items-center justify-between">
                  <p className="text-[13.5px] font-semibold text-wh-navy">
                    Post a Job
                  </p>
                  <span className="rounded-full bg-wh-soft px-2 py-0.5 font-mono text-[9.5px] font-semibold text-wh-blue">
                    Quick
                  </span>
                </div>

                <p className="mt-4 text-[10.5px] font-medium text-slate-500">
                  What skill do you need?
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {postTrades.map((item) => {
                    const active = selectedTrade === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTrade(item.name);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[10.5px] font-semibold transition ${
                          active
                            ? "border-wh-blue bg-wh-soft text-wh-navy"
                            : "border-line bg-white text-slate-600"
                        }`}
                      >
                        <Icon
                          name={item.icon}
                          className={`h-3 w-3 shrink-0 ${
                            active ? "text-wh-blue" : "text-slate-400"
                          }`}
                        />
                        {item.name}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 space-y-2">
                  <div className="rounded-xl border border-line bg-surface/70 px-3 py-2">
                    <p className="text-[9.5px] text-slate-400">Task</p>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-wh-navy">
                      {selectedTask}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 rounded-xl border border-line bg-surface/70 px-3 py-2">
                      <p className="text-[9.5px] text-slate-400">When</p>
                      <p className="mt-0.5 text-[11px] font-semibold text-wh-navy">
                        Today
                      </p>
                    </div>
                    <div className="flex-1 rounded-xl border border-line bg-surface/70 px-3 py-2">
                      <p className="text-[9.5px] text-slate-400">Crew</p>
                      <p className="mt-0.5 text-[11px] font-semibold text-wh-navy">
                        1–2 workers
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDemoPost();
                  }}
                  className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl py-2.5 text-[12px] font-semibold text-white transition ${
                    posted
                      ? "bg-emerald-600"
                      : "bg-wh-blue hover:bg-wh-blue-hover"
                  }`}
                >
                  {posted ? (
                    <>
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                      Preview posted
                    </>
                  ) : (
                    <>
                      Publish job
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
