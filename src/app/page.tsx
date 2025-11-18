export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              🥗 Rekomendasi Diet Personal
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Platform rekomendasi diet yang dipersonalisasi dengan AI Claude
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/register"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Mulai Sekarang
              </a>
              <a
                href="/login"
                className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
              >
                Login
              </a>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                AI-Powered
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Rekomendasi menu dibuat dengan Claude AI berdasarkan profil kesehatan Anda
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-3">🏥</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Personalisasi Kesehatan
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Mempertimbangkan kondisi medis, alergi, dan preferensi diet Anda
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="text-3xl mb-3">🍽️</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Menu Indonesia
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Database makanan Indonesia lengkap dengan informasi nutrisi akurat
              </p>
            </div>
          </div>

          {/* Info Section */}
          <div className="bg-blue-50 dark:bg-gray-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
              Fitur Utama
            </h2>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>Perhitungan BMI, BMR, dan kebutuhan kalori harian otomatis</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>Rekomendasi menu disesuaikan dengan target diet (menurunkan/menaikkan berat badan)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>Menghindari makanan yang menyebabkan alergi atau tidak sesuai kondisi kesehatan</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>Informasi nutrisi lengkap (kalori, protein, karbohidrat, lemak, serat)</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>Alternatif menu dan saran porsi makanan</span>
              </li>
            </ul>
          </div>

          {/* API Status */}
          <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            <p>Powered by Claude AI (Anthropic) • Next.js 14 • PostgreSQL</p>
          </div>
        </div>
      </div>
    </div>
  );
}
