import Link from "next/link";
import { Heart } from 'lucide-react';
import Navigation from "@/components/Navigation";
import { Building2, Users, Shield, Star, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Header */}
      <Navigation />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Connect Healthcare
            <span className="text-emerald-500"> Professionals</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            The premier platform connecting skilled nurses with healthcare employers. 
            Find your dream job or discover exceptional talent.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Nurse Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <Heart className="h-10 w-10 text-emerald-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">I'm a Nurse</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Find your next nursing opportunity. Connect with top healthcare employers 
                and advance your career in healthcare.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Star className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Access to exclusive job opportunities</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Shield className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Verified employer profiles</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Professional networking</span>
                </div>
              </div>
              <Link 
                href="/register?role=nurse"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors flex items-center justify-center group"
              >
                Start as a Nurse
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Employer Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <Building2 className="h-10 w-10 text-emerald-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">I'm an Employer</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Hire qualified nursing professionals. Post jobs, review applications, 
                and build your healthcare team.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-600">
                  <Star className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Access to verified nurse profiles</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Shield className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Background-checked candidates</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 text-emerald-500 mr-3" />
                  <span>Streamlined hiring process</span>
                </div>
              </div>
              <Link 
                href="/register?role=employer"
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors flex items-center justify-center group"
              >
                Start Hiring
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Choose CareerNurses?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-emerald-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Verified Profiles</h4>
              <p className="text-gray-600">All profiles are verified for authenticity and credentials.</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Star className="h-8 w-8 text-emerald-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Quality Matches</h4>
              <p className="text-gray-600">Smart matching algorithm connects the right people.</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-emerald-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Professional Network</h4>
              <p className="text-gray-600">Build meaningful connections in healthcare.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-emerald-500 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of healthcare professionals and employers already using CareerNurses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/register"
              className="bg-white text-emerald-500 hover:bg-emerald-50 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Create Account
            </Link>
            <Link 
              href="/login"
              className="border-2 border-white text-white hover:bg-white hover:text-emerald-500 font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <span className="text-xl font-bold">CareerNurses</span>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <Link href="/about" className="hover:text-emerald-400 transition-colors">About</Link>
              <Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-emerald-400 transition-colors">Terms</Link>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CareerNurses. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
