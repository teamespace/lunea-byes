const STATS = [
  { value: "50K+", label: "Happy Customers" },
  { value: "200+", label: "Natural Products" },
  { value: "15+", label: "Years of Excellence" },
  { value: "98%", label: "Satisfaction Rate" },
];

const Stats = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.value} className="text-center">
              <p className="text-5xl font-bold text-[#4a7c59] md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-[#5a5a5a]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
