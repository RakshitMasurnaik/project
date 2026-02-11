import { Heart, Sparkles, Gift } from 'lucide-react';

function App() {
  const promises = [
    {
      icon: Heart,
      title: "Always Be There",
      description: "I promise to always be by your side through every joy and challenge that comes our way."
    },
    {
      icon: Sparkles,
      title: "Make You Smile",
      description: "I promise to bring a smile to your face every single day, no matter what."
    },
    {
      icon: Gift,
      title: "Cherish Every Moment",
      description: "I promise to treasure every moment we spend together and create beautiful memories."
    },
    {
      icon: Heart,
      title: "Love Unconditionally",
      description: "I promise to love you unconditionally, with all my heart, today and always."
    },
    {
      icon: Sparkles,
      title: "Support Your Dreams",
      description: "I promise to support your dreams and be your biggest cheerleader in everything you do."
    },
    {
      icon: Gift,
      title: "Keep Growing Together",
      description: "I promise to grow with you, learn with you, and build a beautiful future together."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-red-100">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmYjZjMSIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjMiLz48L2c+PC9zdmc+')] opacity-40"></div>

      <div className="relative max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Heart className="w-12 h-12 text-rose-500 fill-rose-500 animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
            Promise Day
          </h1>
          <p className="text-2xl text-rose-700 font-light tracking-wide">
            My Promises to You
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-rose-300"></div>
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-rose-300"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {promises.map((promise, index) => {
            const Icon = promise.icon;
            return (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-rose-100"
              >
                <div className="flex items-center justify-center w-16 h-16 mb-6 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  {promise.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {promise.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center bg-white/60 backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-rose-100">
          <Sparkles className="w-10 h-10 text-rose-500 mx-auto mb-6" />
          <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto italic">
            "These promises come from the depths of my heart. Every word is a commitment,
            every commitment is a piece of my soul dedicated to you. Happy Promise Day!"
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
