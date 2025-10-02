"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { SunIcon, ArrowRightIcon } from "lucide-react";
import { useState } from "react";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-700">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 mr-2">
            <SunIcon className="w-5 h-5 text-indigo-500" />
          </span>
          SunLanding
        </div>
        <div className="flex gap-4">
          <a href="#features" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Features</a>
          <a href="#about" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">About</a>
          <a href="#contact" className="text-gray-700 hover:text-indigo-600 font-medium transition-colors">Contact</a>
        </div>
        <Button variant="outline">Sign In</Button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 py-20 max-w-6xl mx-auto w-full gap-12">
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Welcome to <span className="text-indigo-600">SunLanding</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-xl">
            The modern, beautiful landing page template for your next big idea. Fast, responsive, and easy to customize.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mt-4 max-w-md">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="flex-1"
              disabled={submitted}
            />
            <Button type="submit" disabled={submitted || !email.trim()}>
              {submitted ? "Subscribed!" : (
                <span className="flex items-center gap-2">Get Started <ArrowRightIcon className="w-4 h-4" /></span>
              )}
            </Button>
          </form>
          {submitted && (
            <span className="text-green-600 text-sm mt-2">Thank you for subscribing!</span>
          )}
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="aspect-video w-full max-w-md rounded-3xl bg-gradient-to-tr from-indigo-200 via-indigo-100 to-blue-100 flex items-center justify-center shadow-lg">
            <span className="text-7xl md:text-8xl">🌞</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full bg-white py-16 px-8 border-t border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="flex flex-col items-center p-8 gap-4 shadow hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 mb-2">
                <SunIcon className="w-8 h-8 text-indigo-500" />
              </div>
              <h3 className="font-semibold text-lg text-gray-800">Bright Design</h3>
              <p className="text-gray-600 text-center">Modern, clean, and vibrant layouts that make your brand shine.</p>
            </Card>
            <Card className="flex flex-col items-center p-8 gap-4 shadow hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 mb-2">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-800">Lightning Fast</h3>
              <p className="text-gray-600 text-center">Optimized for speed and performance on all devices.</p>
            </Card>
            <Card className="flex flex-col items-center p-8 gap-4 shadow hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-indigo-100 mb-2">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-800">Easy Customization</h3>
              <p className="text-gray-600 text-center">Tailor every section to fit your unique needs with ease.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-16 px-8 bg-gradient-to-br from-indigo-50 to-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="aspect-square w-48 rounded-2xl bg-indigo-200 flex items-center justify-center mx-auto md:mx-0">
              <span className="text-6xl">🚀</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">About SunLanding</h2>
            <p className="text-gray-700 text-lg">
              SunLanding is crafted for startups, creators, and businesses who want a beautiful web presence without the hassle. Built with Next.js, Shadcn UI, and Tailwind CSS, it’s fast, accessible, and easy to extend.
            </p>
            <ul className="list-disc list-inside text-gray-600 mt-2 space-y-1">
              <li>Responsive on all devices</li>
              <li>Accessible and SEO-friendly</li>
              <li>Production-ready code</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-16 px-8 bg-white border-t border-gray-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Contact Us</h2>
          <form className="flex flex-col gap-4 bg-gray-50 rounded-xl p-8 shadow">
            <Input type="text" placeholder="Your Name" required />
            <Input type="email" placeholder="Your Email" required />
            <textarea
              className="resize-none rounded-md border border-gray-200 p-3 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Your Message"
              required
            />
            <Button type="submit" className="self-end">Send Message</Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 px-8 bg-indigo-900 text-white text-center mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-lg font-semibold">SunLanding</span>
          <span className="text-sm">&copy; {new Date().getFullYear()} SunLanding. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
