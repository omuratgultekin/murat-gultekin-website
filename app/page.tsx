'use client'

import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Mail, Linkedin, Globe, Award, Users, Heart, BookOpen } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Dr. Murat Gultekin"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="font-semibold text-gray-900 hidden sm:inline">Dr. Murat Gultekin</span>
          </div>
          <div className="flex gap-4">
            <a href="#about" className="text-sm text-gray-600 hover:text-gray-900 transition">About</a>
            <a href="#expertise" className="text-sm text-gray-600 hover:text-gray-900 transition">Expertise</a>
            <a href="#achievements" className="text-sm text-gray-600 hover:text-gray-900 transition">Achievements</a>
            <a href="/pricing" className="text-sm text-gray-600 hover:text-gray-900 transition">Pricing</a>
            <a href="#contact" className="text-sm text-gray-600 hover:text-gray-900 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: 'url(/images/hero-bg.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/80 via-white/70 to-white/60" />

        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Dr. Murat Gultekin
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 font-light">
            Gynecological Oncologist & Cancer Prevention Pioneer
          </p>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Distinguished professor and international advocate for cervical cancer prevention, HPV screening innovation, and patient-centered oncology care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/pricing">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto"
              >
                Book Consultation
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-300 w-full sm:w-auto"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">About</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Dr. Murat Gultekin is a renowned gynecological oncologist and associated professor at Zekai Tahir Burak Maternity Hospital in Ankara, Turkey. With decades of clinical expertise and research excellence, he has become a leading voice in cancer prevention and patient advocacy across Europe and internationally.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                As director of the Projects Unit of Cancer Control Department at the Turkish Ministry of Health, Dr. Gultekin has pioneered innovative approaches to cancer screening and prevention that have transformed healthcare delivery in Turkey and beyond.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                His commitment to patient-centered care and evidence-based medicine has earned him recognition as a Distinguished Advocacy Award recipient from the International Gynecologic Cancer Society (IGCS).
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Key Positions</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-700"><strong>Associated Professor</strong> - Zekai Tahir Burak Maternity Hospital, Ankara</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-700"><strong>Director</strong> - Cancer Control Department, Turkish Ministry of Health</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-700"><strong>Chair</strong> - ESGO Prevention and Advocacy Committee</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-700"><strong>Founder</strong> - ENGAGe Advocacy Network</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <span className="text-gray-700"><strong>Expert</strong> - Turkish Parliament Cancer Research Council</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Areas of Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* HPV Screening */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">HPV DNA Screening</h3>
              <p className="text-gray-600 leading-relaxed">
                Pioneer in developing and implementing HPV DNA screening programs that have revolutionized cervical cancer prevention across Turkey and Europe.
              </p>
            </Card>

            {/* Cancer Prevention */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Cancer Prevention</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive approach to cancer prevention including mobile screening trucks, central mammography units, and community-based interventions.
              </p>
            </Card>

            {/* Patient Advocacy */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Patient Advocacy</h3>
              <p className="text-gray-600 leading-relaxed">
                Founder of ENGAGe network, unifying European advocacy organizations to improve patient outcomes and quality of life.
              </p>
            </Card>

            {/* Gynecological Oncology */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Gynecological Oncology</h3>
              <p className="text-gray-600 leading-relaxed">
                Expert clinical care and research in gynecological malignancies with focus on evidence-based treatment and patient outcomes.
              </p>
            </Card>

            {/* Cancer Registry */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Cancer Registry Systems</h3>
              <p className="text-gray-600 leading-relaxed">
                Development and implementation of comprehensive cancer registry and data management systems for improved epidemiological tracking.
              </p>
            </Card>

            {/* Palliative Care */}
            <Card className="p-8 border-0 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Palliative Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Community-based palliative care systems designed to improve quality of life for cancer patients and their families.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Key Achievements</h2>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">IGCS Distinguished Advocacy Award</h3>
              <p className="text-gray-600">
                Recognized by the International Gynecologic Cancer Society for exceptional contributions to patient advocacy and cancer prevention initiatives.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Founder of ENGAGe Network</h3>
              <p className="text-gray-600">
                Established the European Network of Advocacy Groups for Gynecological Oncology, unifying patient advocacy organizations across Europe to improve outcomes and patient care standards.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">HPV Screening Innovation</h3>
              <p className="text-gray-600">
                Leading founder of HPV DNA screening programs and mobile screening trucks that have transformed cervical cancer prevention in Turkey and neighboring regions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">International Leadership</h3>
              <p className="text-gray-600">
                Chair of ESGO Prevention and Advocacy Committee, executive board member of ENYGO, WACC, and APOCP. Advisory member to European Parliamentary Forum and WHO cervical cancer elimination program.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Published Research</h3>
              <p className="text-gray-600">
                Author of hundreds of scientific publications focusing on HPV DNA screening, prevention of gynecological cancers, and patient advocacy with significant impact on clinical practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Get in Touch</h2>
          <p className="text-lg text-gray-600 mb-12">
            Interested in collaboration, speaking engagements, or professional inquiries? I'd be happy to connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:contact@muratgultekin.com">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
                <Mail className="w-5 h-5 mr-2" />
                Send Email
              </Button>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Dr. Murat Gultekin</h3>
              <p className="text-sm">Gynecological Oncologist & Cancer Prevention Expert</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Affiliations</h3>
              <ul className="text-sm space-y-2">
                <li>Zekai Tahir Burak Maternity Hospital</li>
                <li>Turkish Ministry of Health</li>
                <li>European Society of Gynaecologic Oncology</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Connect</h3>
              <ul className="text-sm space-y-2">
                <li><a href="mailto:contact@muratgultekin.com" className="hover:text-white transition">Email</a></li>
                <li><a href="https://linkedin.com" className="hover:text-white transition">LinkedIn</a></li>
                <li><a href="/pricing" className="hover:text-white transition">Book Consultation</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2025 Dr. Murat Gultekin. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
