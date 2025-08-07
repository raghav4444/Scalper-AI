import React from "react";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-16 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">
        What Our Users Say
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            avatar: "A",
            text: "“This dashboard changed the way I trade. Everything I need is in one place!”",
            name: "Alex T.",
          },
          {
            avatar: "S",
            text: "“The analytics and real-time data are top-notch. Highly recommended.”",
            name: "Samantha R.",
          },
          {
            avatar: "J",
            text: "“Super easy to use and beautiful design. My go-to trading platform.”",
            name: "Jordan M.",
          },
        ].map((t, i) => (
          <div
            key={t.name}
            className="bg-gray-800 rounded-2xl shadow-xl border border-blue-500/20 p-8 flex flex-col items-center transition-transform duration-300 ease-out hover:scale-105 hover:shadow-2xl animate-fade-in"
            style={{ perspective: "800px" }}
          >
            <div className="w-16 h-16 rounded-full bg-blue-700 mb-4 flex items-center justify-center text-2xl font-bold">
              {t.avatar}
            </div>
            <p className="text-gray-300 mb-4 text-center">{t.text}</p>
            <span className="text-blue-400 font-semibold">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
