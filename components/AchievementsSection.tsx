import { Reveal } from "@/components/Reveal";
import { achievementStats } from "@/lib/site-config";

export function AchievementsSection() {
  return (
    <section
      aria-label="Key achievements and metrics"
      className="border-b border-[#242424] bg-[#0A0A0A] py-10 md:py-12"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {achievementStats.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-[14px] border border-[#242424] bg-[#141414] p-5 transition-colors duration-200 hover:border-[#F5D90A]/50">
                <div>
                  <p className="font-display text-2xl font-bold tracking-tight text-[#F5D90A] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#FFFFFF]">
                    {stat.label}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
