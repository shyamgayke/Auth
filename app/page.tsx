import Link from 'next/link';
import { Shield, Lock, RefreshCw, Users, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">AuthFlow</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary mb-6">
            <Shield className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Production-Ready Authentication</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6 animate-fade-in">
            Secure Authentication
            <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Enterprise-level authentication with JWT tokens, role-based access control, 
            and secure HTTP-only cookies. Built with Next.js and MongoDB.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Link
              href="/register"
              className="btn btn-primary text-lg px-8 py-4 flex items-center space-x-2"
            >
              <span>Start Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-secondary text-lg px-8 py-4"
            >
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-surface/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary text-center mb-12">
            Everything You Need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="card">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Secure Tokens</h3>
              <p className="text-text-secondary text-sm">
                JWT access tokens with 15-min expiry and refresh tokens with 7-day rotation
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Role-Based Access</h3>
              <p className="text-text-secondary text-sm">
                Granular permissions with user and admin roles for complete access control
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                <RefreshCw className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Auto Refresh</h3>
              <p className="text-text-secondary text-sm">
                Automatic token refresh with middleware protection and seamless UX
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">User Management</h3>
              <p className="text-text-secondary text-sm">
                Admin panel with user listing, role management, and account controls
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-8">
            Built With Modern Tech
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {['Next.js 14', 'TypeScript', 'MongoDB', 'JWT', 'Tailwind CSS', 'Zod'].map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 bg-surface rounded-xl text-text-secondary font-medium"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="gradient-border p-12">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-text-secondary mb-8">
              Start building secure applications with production-ready authentication
            </p>
            <Link
              href="/register"
              className="btn btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto text-center text-text-secondary">
          <p>© 2024 AuthFlow. Built with Next.js and MongoDB.</p>
        </div>
      </footer>
    </div>
  );
}
