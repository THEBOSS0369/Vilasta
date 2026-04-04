"use client";

const stats = [
  { value: "500+", label: "properties" },
  { value: "10+", label: "years experience" },
  { value: "96%", label: "client retention" },
  { value: "100+", label: "regular investors" },
];

export default function StatsSection() {
  return (
    <section className="py-12 px-6 lg:px-10 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex-1 min-w-[200px] bg-gray-50 rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-gray-100"
            >
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
