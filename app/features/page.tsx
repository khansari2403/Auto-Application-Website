'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Zap,
  Shield,
  Cpu,
  Rocket,
  Users,
  Mail,
  FileText,
  CheckCircle2,
  ArrowRight,
  Github
} from 'lucide-react';
import Link from 'next/link';

export default function FeaturesPage() {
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
            <a href="/#support" className="hover:text-purple-400 transition">Support</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <Badge className="mx-auto bg-purple-500/20 text-purple-300 border-purple-500/50">
            ✨ Complete Feature Breakdown
          </Badge>
          
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
            Powerful Features,
            <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Zero Complexity
            </span>
          </h1>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to automate your job search, all in one beautiful desktop application.
          </p>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/30">
        <div className="max-w-7xl mx-auto">
          {/* Profile Management */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Users className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">Profile Management</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  LinkedIn Import
                </h3>
                <p className="text-gray-300">
                  Automatically scrape your LinkedIn profile including experience, education, skills, and certifications. Just provide your profile URL and let the app do the work.
                </p>
              </Card>
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Manual Profile Editor
                </h3>
                <p className="text-gray-300">
                  Prefer to enter data manually? Use our intuitive profile editor to add or modify any information. Full control over your professional data.
                </p>
              </Card>
            </div>
          </div>

          {/* Job Search */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Rocket className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">Job Search & Discovery</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Multi-Platform Search
                </h3>
                <p className="text-gray-300">
                  Search across LinkedIn, Indeed, Glassdoor, Xing, and custom job websites. Aggregate all job listings in one place and filter by your preferences.
                </p>
              </Card>
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Smart Filtering
                </h3>
                <p className="text-gray-300">
                  Filter jobs by location, salary, job type, experience level, and more. Save your search preferences and get automatic updates.
                </p>
              </Card>
            </div>
          </div>

          {/* AI Document Generation */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Sparkles className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">AI-Powered Document Generation</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "CV/Resume", desc: "Tailored to each job posting with relevant skills and experience highlighted" },
                { title: "Cover Letter", desc: "Concise 250-300 word letters that match the job requirements" },
                { title: "Motivation Letter", desc: "Formal one-page letters showing genuine interest in the company" },
                { title: "Portfolio", desc: "Showcase your projects and achievements in a professional format" },
                { title: "Proposal", desc: "Business proposals for freelance or contract positions" },
                { title: "PDF Export", desc: "Convert any document to PDF with professional formatting" }
              ].map((doc, idx) => (
                <Card key={idx} className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                  <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    {doc.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{doc.desc}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Smart Apply */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Zap className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">Smart Auto-Apply</h2>
            </div>
            <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Automated Form Filling</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Automatically fill out job application forms</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Handle account creation automatically</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Q&A system for unknown form fields</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Submit applications with one click</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Quality Assurance</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Review before submitting</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Auditor AI checks for hallucinations</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Anti-fabrication measures</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Detailed application logs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Email & Communication */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Mail className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">Email & Communication</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Email Monitoring
                </h3>
                <p className="text-gray-300">
                  Monitor your inbox for responses and verification emails. Get notified when companies reach out about your applications.
                </p>
              </Card>
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  Virtual Secretary
                </h3>
                <p className="text-gray-300">
                  Automated follow-ups, auto-replies, and email management. Let the app handle routine communication while you focus on interviews.
                </p>
              </Card>
            </div>
          </div>

          {/* UI & Customization */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Cpu className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">UI & Customization</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  8 Beautiful Themes
                </h3>
                <p className="text-gray-300 mb-4">
                  Choose from 4 design styles (Minimalism, Material, Glassmorphism, Neumorphism) with light and dark modes.
                </p>
                <div className="flex gap-2 flex-wrap">
                  {['Minimalism', 'Material', 'Glass', 'Neumorphism'].map((theme) => (
                    <Badge key={theme} className="bg-purple-500/30 text-purple-200 border-purple-500/50">
                      {theme}
                    </Badge>
                  ))}
                </div>
              </Card>
              <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  10 Languages
                </h3>
                <p className="text-gray-300 mb-4">
                  Full internationalization support for global users.
                </p>
                <div className="flex gap-2 flex-wrap">
                  {['English', 'German', 'French', 'Spanish', 'More...'].map((lang) => (
                    <Badge key={lang} className="bg-pink-500/30 text-pink-200 border-pink-500/50">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Security & Privacy */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Shield className="w-8 h-8 text-purple-400" />
              <h2 className="text-3xl font-bold">Security & Privacy</h2>
            </div>
            <Card className="bg-white/5 backdrop-blur border-purple-500/20 p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Your Data, Your Control</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>100% local storage - no cloud</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>No data collection or tracking</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>No data selling or sharing</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Electron context isolation</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Enterprise Grade</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Secure IPC communication</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>API keys stored locally</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>No sensitive data in logs</span>
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>Open source for transparency</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold">Ready to Experience All These Features?</h2>
          <p className="text-xl text-white/90">
            Download Auto-Application today and start automating your job search.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-purple-600 hover:bg-gray-100 text-lg h-14 px-8"
            >
              Download Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 text-lg h-14 px-8"
            >
              <Github className="w-5 h-5 mr-2" />
              View on GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-gray-400 text-sm">
          <p>© 2026 Auto-Application. Built with ❤️ by Khansari. All rights reserved.</p>
          <p className="mt-2">Free forever. Open source. Fully local. No tracking. No ads.</p>
        </div>
      </footer>
    </div>
  );
}
