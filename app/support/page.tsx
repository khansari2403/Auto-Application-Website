'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Users,
  Mail,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  Zap,
  CheckCircle2,
  Gift,
  MessageCircle,
  Coffee,
  Rocket
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function SupportPage() {
  const [email, setEmail] = useState('');
  const [selectedAmount, setSelectedAmount] = useState('25');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/30 backdrop-blur-md border-b border-purple-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <Zap className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Auto-Application
            </span>
          </Link>
          <div className="flex gap-4">
            <a href="/#features" className="hover:text-purple-400 transition">Features</a>
            <a href="/#download" className="hover:text-purple-400 transition">Download</a>
            <a href="/support" className="text-purple-400">Support</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <Badge className="mx-auto bg-pink-500/20 text-pink-300 border-pink-500/50">
            ❤️ Support the Developer
          </Badge>
          
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
            Help Me Keep Building
            <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Amazing Tools
            </span>
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Auto-Application is free forever because I believe everyone deserves access to powerful tools. 
            If you love using it, here are ways you can support the project and help me continue development.
          </p>
        </div>
      </section>

      {/* Why Support */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why Your Support Matters</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Rocket,
                title: "New Features",
                desc: "Your donations fund development of new features like advanced AI models, more job platforms, and automation improvements."
              },
              {
                icon: Rocket,
                title: "Bug Fixes",
                desc: "Help me maintain the app, fix bugs quickly, and ensure it works smoothly across all platforms and systems."
              },
              {
                icon: Users,
                title: "Community",
                desc: "Support helps me build a thriving community, create tutorials, and provide better documentation and support."
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <item.icon className="w-12 h-12 text-pink-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Make a Donation</h2>
          <p className="text-center text-gray-300 mb-12 text-lg">
            Choose an amount or donate custom. Every contribution helps!
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Donation Cards */}
            <div>
              <h3 className="text-2xl font-bold mb-6">One-Time Donation</h3>
              <div className="space-y-4 mb-8">
                {[
                  { amount: '5', icon: Coffee, label: 'Buy me a coffee' },
                  { amount: '25', icon: Gift, label: 'Support development' },
                  { amount: '100', icon: Rocket, label: 'Major contribution' },
                  { amount: 'custom', icon: Heart, label: 'Custom amount' }
                ].map((option) => (
                  <Button
                    key={option.amount}
                    onClick={() => setSelectedAmount(option.amount)}
                    className={`w-full h-14 text-lg justify-start px-6 transition ${
                      selectedAmount === option.amount
                        ? 'bg-pink-600 hover:bg-pink-700'
                        : 'bg-white/10 hover:bg-white/20 border border-purple-500/30'
                    }`}
                  >
                    <option.icon className="w-5 h-5 mr-3" />
                    <span className="flex-1 text-left">
                      {option.amount === 'custom' ? 'Custom Amount' : `Donate $${option.amount}`}
                    </span>
                    <span className="text-sm opacity-75">{option.label}</span>
                  </Button>
                ))}
              </div>

              <Card className="bg-white/5 backdrop-blur border-pink-500/50 p-6">
                <h4 className="font-bold mb-4">Payment Methods</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span>PayPal</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span>Stripe (Credit/Debit Card)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span>Cryptocurrency (Bitcoin, Ethereum)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span>Bank Transfer</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recurring Donation */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Monthly Supporter</h3>
              <Card className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur border-pink-500/50 p-8 mb-6">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold mb-2">Become a Monthly Supporter</h4>
                    <p className="text-gray-300">
                      Set up a recurring monthly donation and get exclusive perks!
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Early access to new features</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Direct support channel</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Feature request priority</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Your name in supporters list</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Monthly development updates</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full bg-pink-600 hover:bg-pink-700 h-12 text-lg">
                      <Heart className="w-5 h-5 mr-2" />
                      Become a Supporter
                    </Button>
                    <p className="text-sm text-gray-400 text-center">
                      Starting at $5/month • Cancel anytime
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Follow & Connect</h2>
          <p className="text-center text-gray-300 mb-12 text-lg">
            Stay updated with new features, tips, and behind-the-scenes content. Your follows help me reach more people!
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Instagram,
                name: "Instagram",
                handle: "@khansari_dev",
                desc: "Daily tips, feature updates, and job hunting advice",
                color: "from-pink-500 to-purple-500",
                link: "#"
              },
              {
                icon: Linkedin,
                name: "LinkedIn",
                handle: "Khansari",
                desc: "Professional updates and career insights",
                color: "from-blue-500 to-blue-600",
                link: "#"
              },
              {
                icon: Twitter,
                name: "Twitter/X",
                handle: "@khansari_dev",
                desc: "Real-time updates and community engagement",
                color: "from-sky-400 to-sky-600",
                link: "#"
              },
              {
                icon: Github,
                name: "GitHub",
                handle: "khansari2403",
                desc: "Source code, issues, and contributions",
                color: "from-gray-600 to-gray-800",
                link: "#"
              }
            ].map((social, idx) => (
              <a key={idx} href={social.link}>
                <Card className="bg-white/5 backdrop-blur border-purple-500/20 hover:border-purple-500/50 transition p-6 h-full cursor-pointer group">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center mb-4 group-hover:scale-110 transition`}>
                    <social.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{social.name}</h3>
                  <p className="text-purple-400 text-sm mb-3">{social.handle}</p>
                  <p className="text-gray-300">{social.desc}</p>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur border-purple-500/50 p-8 md:p-12">
            <div className="text-center space-y-6">
              <Mail className="w-12 h-12 text-purple-400 mx-auto" />
              <h2 className="text-3xl font-bold">Join the Community</h2>
              <p className="text-gray-300 text-lg">
                Get weekly tips, feature updates, and exclusive content delivered to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/10 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                />
                <Button className="bg-purple-600 hover:bg-purple-700 px-8">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-gray-400">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Support FAQ</h2>

          <div className="space-y-4">
            {[
              {
                q: "Is my donation tax-deductible?",
                a: "Auto-Application is not a registered nonprofit, so donations are not tax-deductible. However, you're supporting independent open-source development!"
              },
              {
                q: "What happens to my donation?",
                a: "Your donation goes directly to development costs, server maintenance, AI API costs, and funding new features. I'm transparent about how funds are used."
              },
              {
                q: "Can I get a refund?",
                a: "Yes! If you're not satisfied, contact me within 30 days for a full refund. No questions asked."
              },
              {
                q: "Do I get anything for donating?",
                a: "One-time donors get our gratitude and a mention in the supporters list. Monthly supporters get early access to features, priority support, and more!"
              },
              {
                q: "Is the app still free if I don't donate?",
                a: "Absolutely! Auto-Application is 100% free forever, with or without donations. Donations are purely optional and help support development."
              },
              {
                q: "How can I contact you?",
                a: "You can reach me via email, Instagram, LinkedIn, Twitter, or GitHub. I try to respond to all messages within 24 hours."
              }
            ].map((item, idx) => (
              <Card key={idx} className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-purple-400" />
                  {item.q}
                </h3>
                <p className="text-gray-300 ml-7">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">Thank You for Your Support!</h2>
          <p className="text-xl text-white/90">
            Whether you donate, follow, or just use Auto-Application, you're helping me build better tools for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 text-lg h-14 px-8"
            >
              <Heart className="w-5 h-5 mr-2" />
              Donate Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 text-lg h-14 px-8"
            >
              <Instagram className="w-5 h-5 mr-2" />
              Follow on Instagram
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-purple-400" />
                <span className="font-bold">Auto-Application</span>
              </div>
              <p className="text-gray-400 text-sm">
                Free, open-source job application automation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-purple-400">Home</Link></li>
                <li><Link href="/features" className="hover:text-purple-400">Features</Link></li>
                <li><a href="#" className="hover:text-purple-400">Download</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/support" className="hover:text-purple-400">Donate</a></li>
                <li><a href="#" className="hover:text-purple-400">Contact</a></li>
                <li><a href="https://github.com/khansari2403/Auto-Application" className="hover:text-purple-400">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-purple-400">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-purple-400">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-500/20 pt-8 text-center text-gray-400 text-sm">
            <p>© 2026 Auto-Application. Built with ❤️ by Khansari. All rights reserved.</p>
            <p className="mt-2">Free forever. Open source. Fully local. No tracking. No ads.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
