import React from 'react'

// Portfolio — Single-file React component (TailwindCSS)
// Default export: <Portfolio />
// This version fixes potential syntax issues (avoid special dashes and ensure all strings are plain ASCII).

export default function Portfolio() {
  const year = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-indigo-200 text-gray-900 antialiased">
      <header className="max-w-6xl mx-auto px-6 py-10">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-white font-bold">KP</div>
            <div>
              <h1 className="text-2xl font-semibold">Krishna Priya Kommineni</h1>
              <p className="text-sm text-gray-600">Full-stack Software Engineer - Java, React, Cloud-native</p>
            </div>
          </div>
          <div className="space-x-4">
            <a href="#work" className="text-sm font-medium hover:underline">Experience</a>
            <a href="#projects" className="text-sm font-medium hover:underline">Projects</a>
            <a href="#skills" className="text-sm font-medium hover:underline">Skills</a>
            <a href="#contact" className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white text-sm px-8 py-4 rounded-2xl shadow-2xl hover:scale-110 transition-transform hover:shadow-pink-300/50">Contact</a>
          </div>
        </nav>

        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-6xl font-extrabold leading-tight tracking-tight bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">Hi - I'm Krishna, a Full-stack Software Engineer building scalable, cloud-native applications.</h2>
            <p className="mt-4 text-gray-700">I design and implement robust backend systems in Java & Spring, build reactive frontends with React and Next.js, and deploy resilient microservices on GCP/AWS using infrastructure as code. I focus on performance, security, and observability - turning product requirements into production-ready systems.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:Krishnapriyak1417@gmail.com" className="inline-flex items-center px-5 py-3 border rounded-lg text-sm hover:bg-gray-100 transition">Email</a>
              <a href="#projects" className="inline-flex items-center px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md text-sm">View Projects</a>
              <a href="#work" className="inline-flex items-center px-5 py-3 border rounded-lg text-sm hover:bg-gray-100 transition">Experience</a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-700">
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <div className="text-xs text-gray-500">Location</div>
                <div className="font-medium">United States</div>
              </div>
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <div className="text-xs text-gray-500">Email</div>
                <div className="font-medium break-all leading-snug">Krishnapriyak1417@gmail.com</div>
              </div>
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <div className="text-xs text-gray-500">Phone</div>
                <div className="font-medium">+1 936-330-6119</div>
              </div>
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <div className="text-xs text-gray-500">Availability</div>
                <div className="font-medium">Open to opportunities</div>
              </div>
            </div>
          </div>

          <aside className="bg-white/40 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/30 p-6">
            <h3 className="text-lg font-medium">Quick highlights</h3>
            <ul className="mt-4 space-y-3 text-gray-700 text-sm">
              <li>Java & Spring microservices, REST & gRPC</li>
              <li>React, Next.js, modern frontend architecture</li>
              <li>GCP & Terraform - cloud-native deployments</li>
              <li>CI/CD with GitHub Actions, Docker</li>
              <li>Observability: Prometheus, Datadog</li>
            </ul>
          </aside>
        </section>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {/* Skills */}
        <section id="skills" className="mt-6">
          <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl">
            <h3 className="text-xl font-semibold">Technical Skills</h3>
            <p className="mt-2 text-sm text-gray-600">Languages, frameworks, cloud & tooling I use on a daily basis.</p>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-4 border rounded-md">
                <div className="text-xs text-gray-500">Frontend</div>
                <div className="font-medium mt-1">React · Next.js · TypeScript · Redux · Tailwind</div>
              </div>
              <div className="p-4 border rounded-md">
                <div className="text-xs text-gray-500">Backend</div>
                <div className="font-medium mt-1">Java (Spring) · Python (FastAPI/Flask) · Node.js</div>
              </div>
              <div className="p-4 border rounded-md">
                <div className="text-xs text-gray-500">Databases</div>
                <div className="font-medium mt-1">PostgreSQL · Redis · NoSQL</div>
              </div>
              <div className="p-4 border rounded-md">
                <div className="text-xs text-gray-500">Cloud & DevOps</div>
                <div className="font-medium mt-1">GCP · AWS · Terraform · Docker · GitHub Actions</div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="work" className="mt-8">
          <h3 className="text-2xl font-semibold">Experience</h3>

          <div className="mt-4 space-y-6">
            <ExperienceCard
              company="JP Morgan Chase"
              title="Senior Software Engineer"
              period="Aug 2025 - Present"
              bullets={[
                'Designed and developed Java Spring microservices for healthcare features; focused on performance and security.',
                'Implemented REST and gRPC services with JWT-based authentication and RBAC.',
                'Provisioned GCP infra using Terraform and automated deployments via GitHub Actions.',
                'Monitored production systems with Prometheus and Datadog; performed load testing and on-call rotations.'
              ]}
            />

            <ExperienceCard
              company="Humana"
              title="Software Developer"
              period="Nov 2021 - May 2023"
              bullets={[
                'Built scalable full-stack applications with React and Flask; created custom D3 visualizations.',
                'Improved API latency by 40% using Redis caching and backend optimizations.',
                'Migrated React class components to hooks, modernizing frontend architecture.',
                'Implemented Jenkins CI/CD pipelines and Alembic schema migrations.'
              ]}
            />

            <ExperienceCard
              company="United Health Group"
              title="Full Stack Developer"
              period="Feb 2018 - Oct 2021"
              bullets={[
                'Developed enterprise admin tools with React and Node.js; built secure authentication systems.',
                'Optimized PostgreSQL queries and introduced partitioning for scale.',
                'Designed multi-tenant SaaS features with tenant-level RBAC and auditing.',
                'Authored technical documentation and onboarding guides for new engineers.'
              ]}
            />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-10">
          <h3 className="text-2xl font-semibold">Selected Projects</h3>
          <p className="text-sm text-gray-600 mt-2">Hand-picked projects that demonstrate architecture, performance and product thinking.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <ProjectCard
              title="Real-time Telecom Dashboard"
              tech="React · D3.js · Flask · PostgreSQL · Redis"
              desc="Interactive dashboards for telecom operations with custom D3 visualizations and real-time ingestion pipelines. Achieved sub-second update times and scalable streaming ingestion."
              link="#"
            />

            <ProjectCard
              title="GCP Microservices Migration"
              tech="Java (Spring) · GCP · Terraform · GitHub Actions"
              desc="Migrated legacy monolith to cloud-native microservices using GCP Cloud Run and App Engine. Automated infra via Terraform and set up CI/CD for zero-downtime deploys."
              link="#"
            />

            <ProjectCard
              title="Analytics & Alerts Platform"
              tech="FastAPI · Prometheus · Datadog · Docker"
              desc="Built analytics pipelines with background workers, instrumented services for observability, and created alerting playbooks to reduce incident MTTR."
              link="#"
            />
          </div>
        </section>

        {/* Certifications & Education */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl">
            <h4 className="font-semibold">Certifications</h4>
            <ul className="mt-3 text-sm text-gray-700 space-y-2">
              <li>Advanced React & Front-End Architecture (Meta/Udemy)</li>
              <li>Full Stack Development - IBM</li>
              <li>AWS GenAI - AWS Educate</li>
            </ul>
          </div>

          <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl">
            <h4 className="font-semibold">Education</h4>
            <div className="mt-3 text-sm text-gray-700">
              <div className="font-medium">Master's in Computer Science / Technology</div>
              <div className="text-gray-600">Eastern Illinois University</div>
              <div className="mt-3 font-medium">Bachelor's in Computer Science & Engineering</div>
              <div className="text-gray-600">Acharya Nagarjuna University</div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-12">
          <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl flex flex-col md:flex-row items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold">Let's connect</h3>
              <p className="text-sm text-gray-600 mt-2">I'm actively looking for interesting engineering opportunities. Email is the fastest way to reach me.</p>

              <div className="mt-4 text-sm text-gray-700 space-y-1">
                <div><strong>Email:</strong> Krishnapriyak1417@gmail.com</div>
                <div><strong>Phone:</strong> +1 936-330-6119</div>
              </div>
            </div>

            <div className="mt-6 md:mt-0">
              <a href="mailto:Krishnapriyak1417@gmail.com" className="inline-block px-12 py-5 bg-gradient-to-r from-fuchsia-500 to-indigo-600 text-white rounded-2xl text-lg shadow-xl hover:scale-110 transition-transform min-w-[420px] whitespace-normal">Email Krishna</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-600 flex items-center justify-between">
          <div>© {year} Krishna Priya Kommineni</div>
          <div>Built with React · Tailwind</div>
        </div>
      </footer>
    </div>
  )
}


function ExperienceCard({ company, title, period, bullets }) {
  return (
    <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold">{title}</h4>
          <div className="text-sm text-gray-500">{company}</div>
        </div>
        <div className="text-sm text-gray-500">{period}</div>
      </div>
      <ul className="mt-4 list-disc list-inside text-sm text-gray-700 space-y-2">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  )
}

function ProjectCard({ title, tech, desc, link }) {
  return (
    <div className="backdrop-blur-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6 transition hover:shadow-2xl flex flex-col justify-between">
      <div>
        <h4 className="font-semibold">{title}</h4>
        <div className="text-xs text-gray-500 mt-1">{tech}</div>
        <p className="mt-3 text-sm text-gray-700">{desc}</p>
      </div>
      <div className="mt-4">
        <a href={link} className="text-sm font-medium text-indigo-600 hover:underline">View details</a>
      </div>
    </div>
  )
}
