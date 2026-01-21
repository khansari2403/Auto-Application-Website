'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Zap, 
  Heart, 
  Users, 
  Sparkles, 
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  ArrowRight,
  Shield,
  Cpu,
  Rocket,
  Star,
  TrendingUp,
  Lock,
  Zap as ZapIcon
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Auto-Application
            </span>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#download" className="text-gray-600 hover:text-gray-900 transition">Download</a>
            <a href="#support" className="text-gray-600 hover:text-gray-900 transition">Support</a>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="w-fit bg-blue-100 text-blue-700 border-blue-200">
                ✨ Free Forever • Open Source
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Stop Wasting Time on Job Applications
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Automate your entire job search. Generate AI-powered CVs, cover letters, and apply to hundreds of jobs in minutes, not weeks.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg h-14 px-8"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Now (Free)
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-gray-300 text-gray-900 hover:bg-gray-50 text-lg h-14 px-8"
              >
                <Github className="w-5 h-5 mr-2" />
                View on GitHub
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Free Forever</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">∞</div>
                <div className="text-sm text-gray-600">No Limits</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Local Control</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-200">
              <div className="space-y-4">
                <div className="h-12 bg-gray-200 rounded-lg"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="pt-4 space-y-3">
                  <div className="h-3 bg-blue-200 rounded"></div>
                  <div className="h-3 bg-blue-200 rounded w-5/6"></div>
                  <div className="h-3 bg-blue-200 rounded w-4/6"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to land your dream job
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "AI-Powered Documents",
                description: "Generate tailored CVs, cover letters, and motivation letters in seconds"
              },
              {
                icon: Zap,
                title: "Smart Auto-Apply",
                description: "Automatically fill out forms and submit applications across platforms"
              },
              {
                icon: Users,
                title: "LinkedIn Integration",
                description: "Import your profile directly or manually enter your information"
              },
              {
                icon: Cpu,
                title: "Multi-Platform Search",
                description: "Search jobs from LinkedIn, Indeed, Glassdoor, Xing, and more"
              },
              {
                icon: Shield,
                title: "100% Private & Secure",
                description: "All data stays on your computer. No cloud, no tracking, no selling"
              },
              {
                icon: Rocket,
                title: "8 Beautiful Themes",
                description: "Choose from stunning themes with light/dark mode and 10 languages"
              }
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all bg-white">
                <feature.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Setup", desc: "Configure your profile and preferences" },
              { step: "2", title: "Search", desc: "Find jobs across multiple platforms" },
              { step: "3", title: "Generate", desc: "AI creates tailored documents" },
              { step: "4", title: "Apply", desc: "Auto-submit or review before sending" }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-white mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
                {idx < 3 && (
                  <ArrowRight className="absolute -right-4 top-6 w-8 h-8 text-blue-600 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Free */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-gray-900">Why Is This Free?</h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            I built Auto-Application to solve a real problem I faced: spending hours on repetitive job applications. 
            I believe everyone deserves access to powerful tools without paywalls. This app is completely free, forever, 
            and you own it 100% — it runs entirely on your computer.
          </p>
          <p className="text-lg text-gray-600">
            If you find value in this tool and want to support its development, consider donating or following me on social media. 
            Your support helps me continue building amazing tools for the community.
          </p>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Get Started in 2 Minutes</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Windows */}
            <Card className="p-8 border border-gray-200 bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⊞</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Windows</h3>
              </div>
              <ol className="space-y-3 text-gray-700 mb-6">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Download the .exe installer</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span>Run the installer</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span>Launch and start applying!</span>
                </li>
              </ol>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Download className="w-4 h-4 mr-2" />
                Download for Windows
              </Button>
            </Card>

            {/* macOS/Linux */}
            <Card className="p-8 border border-gray-200 bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🐧</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">macOS & Linux</h3>
              </div>
              <ol className="space-y-3 text-gray-700 mb-6">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Clone from GitHub</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span>Run: npm install && npm run dev</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span>Start applying!</span>
                </li>
              </ol>
              <Button className="w-full bg-gray-700 hover:bg-gray-800 text-white">
                <Github className="w-4 h-4 mr-2" />
                View on GitHub
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Support the Developer</h2>
            <p className="text-xl text-gray-600">
              Love Auto-Application? Help me continue building amazing tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Donation Card */}
            <Card className="p-8 border border-gray-200 bg-white">
              <Heart className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Make a Donation</h3>
              <p className="text-gray-600 mb-6">
                Your donation directly supports development, server costs, and new features.
              </p>
              <div className="space-y-3 mb-6">
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Donate $5
                </Button>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Donate $25
                </Button>
                <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
                  Donate Custom Amount
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                Secure payments via PayPal, Stripe, or Crypto
              </p>
            </Card>

            {/* Social Media Card */}
            <Card className="p-8 border border-gray-200 bg-white">
              <Users className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Follow & Connect</h3>
              <p className="text-gray-600 mb-6">
                Stay updated with new features, tips, and behind-the-scenes content.
              </p>
              <div className="space-y-3 mb-6">
                <Button className="w-full bg-pink-600 hover:bg-pink-700 text-white justify-start">
                  <Instagram className="w-4 h-4 mr-2" />
                  Follow on Instagram
                </Button>
                <Button className="w-full bg-blue-700 hover:bg-blue-800 text-white justify-start">
                  <Linkedin className="w-4 h-4 mr-2" />
                  Connect on LinkedIn
                </Button>
                <Button className="w-full bg-sky-500 hover:bg-sky-600 text-white justify-start">
                  <Twitter className="w-4 h-4 mr-2" />
                  Follow on Twitter
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                Get exclusive updates and community access
              </p>
            </Card>
          </div>

          {/* Newsletter */}
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 border border-gray-200">
            <div className="text-center space-y-6">
              <Mail className="w-12 h-12 text-blue-600 mx-auto" />
              <h3 className="text-2xl font-bold text-gray-900">Join the Community</h3>
              <p className="text-gray-700">
                Get weekly tips, feature updates, and exclusive content delivered to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-gray-500">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: "Is Auto-Application really free?",
                a: "Yes! It's 100% free forever. No hidden costs, no premium features, no ads. You own the software completely."
              },
              {
                q: "Does it work offline?",
                a: "Yes! The app runs entirely on your computer. You only need internet to search for jobs and send applications."
              },
              {
                q: "Is my data safe?",
                a: "Absolutely. All your data stays on your computer. We don't collect, store, or sell any personal information."
              },
              {
                q: "Can I use it on Mac/Linux?",
                a: "Yes! You can clone the GitHub repository and run it on any system. We also provide Windows installers."
              },
              {
                q: "How accurate is the AI?",
                a: "Our AI generates high-quality documents, but we recommend reviewing them before submitting. The app includes an auditor AI to catch hallucinations."
              },
              {
                q: "What if I find a bug?",
                a: "Report it on GitHub or use the in-app bug report feature. We actively maintain and improve the application."
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border border-gray-200 bg-white">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  {item.q}
                </h3>
                <p className="text-gray-600 ml-7">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">Ready to Transform Your Job Search?</h2>
          <p className="text-xl text-white/90">
            Join thousands of job seekers who are saving hours every week with Auto-Application.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg h-14 px-8"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 text-lg h-14 px-8"
            >
              <Heart className="w-5 h-5 mr-2" />
              Support the Developer
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-blue-400" />
                <span className="font-bold text-white">Auto-Application</span>
              </div>
              <p className="text-sm">
                Free, open-source job application automation tool.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#download" className="hover:text-white">Download</a></li>
                <li><a href="https://github.com/khansari2403/Auto-Application" className="hover:text-white">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#support" className="hover:text-white">Donate</a></li>
                <li><a href="#support" className="hover:text-white">Follow</a></li>
                <li><a href="mailto:support@auto-application.dev" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>© 2026 Auto-Application. Built with ❤️ by Khansari. All rights reserved.</p>
            <p className="mt-2">Free forever. Open source. Fully local. No tracking. No ads.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
