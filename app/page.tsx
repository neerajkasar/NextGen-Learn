'use client';

import { useState } from 'react';

export default function Home() {
  const [search, setSearch] = useState('');

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-700/30 via-fuchsia-600/20 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/30" />
              <span className="text-xl font-semibold tracking-tight">SkillForge</span>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
              <a href="#" className="hover:text-white transition-colors">Explore</a>
              <a href="#" className="hover:text-white transition-colors">Categories</a>
              <a href="#" className="hover:text-white transition-colors">Teach</a>
              <a href="#" className="hover:text-white transition-colors">Sign in</a>
              <button className="rounded-full bg-white text-neutral-900 px-4 py-2 font-medium hover:bg-white/90 transition">
                Get started
              </button>
            </nav>
          </header>

          <div className="mt-12 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Learn anything. Build your future.
              </h1>
              <p className="mt-4 text-white/80 max-w-xl">
                Discover expert-led courses to master development, design, product, and more.
                Hands-on projects, real-world skills, and a community to support your journey.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex-1 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur p-2">
                  <input
                    aria-label="Search courses"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search courses, topics, or instructors"
                    className="w-full rounded-lg bg-transparent px-3 py-2 text-white placeholder-white/50 focus:outline-none"
                  />
                </div>
                <button className="rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 px-5 py-2.5 font-medium shadow-lg shadow-fuchsia-500/30 hover:opacity-90 transition">
                  Search
                </button>
              </div>

              <div className="mt-6 flex items-center gap-6 text-xs text-white/60">
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
                  1,200+ courses
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-blue-400" />
                  300k learners
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block h-2 w-2 rounded-full bg-yellow-400" />
                  Career-focused paths
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-purple-500/20 blur-2xl" />
              <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-fuchsia-500/20 blur-2xl" />
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Modern Angular', tag: 'Framework', color: 'from-emerald-500 to-teal-500' },
                  { title: 'Node & Express', tag: 'Backend', color: 'from-blue-500 to-indigo-500' },
                  { title: 'MongoDB Mastery', tag: 'Database', color: 'from-amber-500 to-orange-500' },
                  { title: 'System Design', tag: 'Architecture', color: 'from-rose-500 to-pink-500' },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition"
                  >
                    <div className={`h-24 rounded-xl bg-gradient-to-br ${c.color} shadow-md`} />
                    <div className="mt-3">
                      <span className="text-[11px] uppercase tracking-wide text-white/60">{c.tag}</span>
                      <h3 className="text-sm font-semibold mt-1">{c.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Trending categories</h2>
          <a href="#" className="text-sm text-white/70 hover:text-white transition">View all</a>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Frontend', items: 320, emoji: '🎨' },
            { name: 'Backend', items: 280, emoji: '🛠️' },
            { name: 'Data', items: 190, emoji: '📊' },
            { name: 'DevOps', items: 150, emoji: '⚙️' },
          ].map((cat) => (
            <button
              key={cat.name}
              className="group rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 text-left hover:bg-white/10 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{cat.emoji}</span>
                <span className="text-xs text-white/60">{cat.items} courses</span>
              </div>
              <div className="mt-3 font-semibold group-hover:translate-x-0.5 transition">
                {cat.name}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Course grid */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-2xl font-bold">Featured courses</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Angular 18 Complete Guide',
              instructor: 'Ava Thompson',
              rating: 4.8,
              lessons: 120,
              color: 'from-purple-500 to-fuchsia-500',
            },
            {
              title: 'Node.js & Express from Zero to Pro',
              instructor: 'Liam Brooks',
              rating: 4.7,
              lessons: 95,
              color: 'from-blue-500 to-indigo-500',
            },
            {
              title: 'MongoDB for Developers',
              instructor: 'Noah Patel',
              rating: 4.6,
              lessons: 80,
              color: 'from-emerald-500 to-teal-500',
            },
          ].map((course) => (
            <div
              key={course.title}
              className="rounded-2xl bg-white/5 ring-1 ring-white/10 overflow-hidden hover:bg-white/10 transition"
            >
              <div className={`h-32 bg-gradient-to-br ${course.color}`} />
              <div className="p-4">
                <h3 className="font-semibold">{course.title}</h3>
                <p className="mt-1 text-sm text-white/70">{course.instructor}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-white/60">
                  <span>★ {course.rating.toFixed(1)}</span>
                  <span>{course.lessons} lessons</span>
                </div>
                <button className="mt-4 w-full rounded-lg bg-white text-neutral-900 py-2 font-medium hover:bg-white/90 transition">
                  Preview
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-white/60">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500 to-fuchsia-500" />
              <span className="font-semibold text-white">SkillForge</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full md:w-auto">
              <div>
                <div className="text-white font-semibold mb-2">Learn</div>
                <ul className="space-y-1">
                  <li><a href="#" className="hover:text-white">All courses</a></li>
                  <li><a href="#" className="hover:text-white">Paths</a></li>
                  <li><a href="#" className="hover:text-white">Certificates</a></li>
                </ul>
              </div>
              <div>
                <div className="text-white font-semibold mb-2">Teach</div>
                <ul className="space-y-1">
                  <li><a href="#" className="hover:text-white">Become an instructor</a></li>
                  <li><a href="#" className="hover:text-white">Instructor hub</a></li>
                </ul>
              </div>
              <div>
                <div className="text-white font-semibold mb-2">Company</div>
                <ul className="space-y-1">
                  <li><a href="#" className="hover:text-white">About</a></li>
                  <li><a href="#" className="hover:text-white">Careers</a></li>
                  <li><a href="#" className="hover:text-white">Contact</a></li>
                </ul>
              </div>
              <div>
                <div className="text-white font-semibold mb-2">Legal</div>
                <ul className="space-y-1">
                  <li><a href="#" className="hover:text-white">Privacy</a></li>
                  <li><a href="#" className="hover:text-white">Terms</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center md:text-left">
            © {new Date().getFullYear()} SkillForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
