import React from "react";
import { ShieldCheck, HeartHandshake, Award, Users, CheckCircle2, ArrowRight } from "lucide-react";
import { getRoutePath } from "@/utils/paths";

export default function BeginnerOrientationGuide() {
  const steps = [
    {
      step: "01",
      title: "Wear Comfortable Workout Attire",
      subtitle: "Zero special gear required on Day 1",
      desc: "Turn up in a standard t-shirt, track pants or comfortable athletic wear, and flat sneakers. Authentic martial discipline begins with simplicity.",
      icon: Users,
    },
    {
      step: "02",
      title: "Learn Centerline & Stance Fundamentals",
      subtitle: "Yee Jee Kim Yeung Ma & Siu Nim Tao",
      desc: "Your Sifu personally introduces centerline balance, triangular guard, and tactile relaxation. You train coordination, breath, and structural power.",
      icon: Award,
    },
    {
      step: "03",
      title: "100% Safe Controlled Partner Drills",
      subtitle: "Zero full-contact sparring on day one",
      desc: "Safety is our constitutional rule. Beginners never face violent impacts. You practice slow, guided sensitivity exercises in an ego-free brotherhood.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-14 sm:py-16 bg-[#03060c] border-b border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            Beginner Friendly • First Time Visitors
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            WHAT TO EXPECT ON YOUR FIRST DAY
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
            Starting martial arts can feel intimidating. Here is exactly what happens during your introductory session at any official WCMAA India dojo.
          </p>
        </div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/80 rounded-2xl border border-slate-800 p-6 relative hover:border-amber-500/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-amber-500/40 group-hover:text-amber-400 transition-colors font-mono">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-amber-400 group-hover:border-amber-500/30">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-white mb-1 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] font-bold text-amber-400/90 mb-2.5">
                  {item.subtitle}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom reassurance callout banner */}
        <div className="mt-8 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 hidden sm:block" />
            <p className="text-xs text-slate-300">
              <strong className="text-white">Have questions before visiting?</strong> You are welcome to observe an active class for free or message our General Secretary directly.
            </p>
          </div>
          <a
            href={getRoutePath("#join")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 shrink-0"
          >
            <span>Inquire About Class Observation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
