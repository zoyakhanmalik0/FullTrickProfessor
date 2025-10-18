import { MessageCircle, Users, TrendingUp, Zap, CheckCircle } from 'lucide-react';

function App() {
  const whatsappChannelLink = 'https://whatsapp.com/channel/0029Vb7MeVh11ulSYHVKEs0I';

  const features = [
    {
      icon: TrendingUp,
      title: 'Latest Tricks & Tips',
      description: 'Stay updated with the newest tricks, hacks, and tutorials',
    },
    {
      icon: Zap,
      title: 'Instant Updates',
      description: 'Get notified instantly when new content is posted',
    },
    {
      icon: Users,
      title: 'Growing Community',
      description: 'Join thousands of members learning together',
    },
  ];

  const benefits = [
    'Exclusive tips and tricks',
    'Tech tutorials and guides',
    'Money-saving hacks',
    'Productivity boosters',
    'Latest app discoveries',
    'And much more!',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl mb-6 shadow-lg transform hover:scale-110 transition-transform duration-300">
              <MessageCircle className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
              Full Trick Professor
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Your ultimate source for tips, tricks, and hacks to make life easier
            </p>

            <a
              href={whatsappChannelLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-emerald-600 hover:to-teal-700"
            >
              <MessageCircle className="w-6 h-6" />
              Join Channel Now
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl mb-4">
                  <feature.icon className="w-7 h-7 text-emerald-600" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              What You'll Get
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-gray-700 text-lg">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="text-center pt-6 border-t border-gray-200">
              <p className="text-gray-600 mb-6 text-lg">
                Join our growing community and never miss an update!
              </p>
              <a
                href={whatsappChannelLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-emerald-600 hover:to-teal-700"
              >
                <MessageCircle className="w-6 h-6" />
                Join Full Trick Professor
              </a>
            </div>
          </div>

          <footer className="text-center mt-12 text-gray-600">
            <p className="text-sm">
              © {new Date().getFullYear()} Full Trick Professor. All rights reserved.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
