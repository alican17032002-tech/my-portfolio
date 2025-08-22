export default function Home() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold text-blue-600">Merhaba! Ben Ahmet</h1>
      <p className="mt-4 text-lg text-gray-600">
        Frontend & React Native Geliştiricisiyim
      </p>

      {/* Yetenekler */}
      <h2 className="mt-10 text-2xl font-semibold">Yeteneklerim</h2>
      <ul className="mt-4 space-y-2 text-gray-700">
        <li>✅ HTML, CSS, JavaScript</li>
        <li>✅ jQuery</li>
        <li>✅ React & React Native</li>
        <li>✅ Redux / MobX</li>
        <li>✅ REST API</li>
        <li>✅ Git, TFS</li>
        <li>✅ Figma, Zeplin</li>
        <li>✅ TypeScript, Next.js</li>
      </ul>
    </div>
  )
}
