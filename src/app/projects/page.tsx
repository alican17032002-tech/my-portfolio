export default function Projects() {
  const projects = [
    {
      title: "E-Ticaret Sitesi",
      description: "Next.js + Redux Toolkit ile geliştirilmiş alışveriş sitesi."
    },
    {
      title: "Mobil Takvim Uygulaması",
      description: "React Native ve MobX kullanarak iOS/Android için yaptım."
    },
    {
      title: "jQuery Plugin",
      description: "Eski bir sistemi jQuery ile geliştirdim."
    }
  ]

  return (
    <div className="mt-20 text-center">
      <h1 className="text-3xl font-bold text-blue-600">Projelerim</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
        {projects.map((p) => (
          <div key={p.title} className="border rounded-xl p-6 shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-gray-600">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
