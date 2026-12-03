import { GlowCard } from "@/components/ui/spotlight-card";

export default function GlowCardDemo() {
  return (
    <div className="w-full min-h-screen flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 p-6 bg-[#050505] overflow-x-hidden">
      <GlowCard glowColor="silver" />
      <GlowCard glowColor="silver" />
      <GlowCard glowColor="silver" />
    </div>
  );
}
