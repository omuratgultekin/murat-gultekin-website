'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle, Mail, Calendar } from 'lucide-react'

/**
 * Success page displayed after successful Stripe payment
 * Shows confirmation and next steps for the user
 */
export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [loading, setLoading] = useState(true)
  const [sessionData, setSessionData] = useState<any>(null)

  // Fetch session details from Stripe (optional - for displaying order info)
  useEffect(() => {
    const fetchSessionData = async () => {
      try {
        if (sessionId) {
          // In a real app, you would fetch session details from your backend
          // For now, we'll just show a generic success message
          setSessionData({ id: sessionId })
        }
      } catch (error) {
        console.error('Error fetching session data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSessionData()
  }, [sessionId])

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="font-semibold text-gray-900">
            Dr. Murat Gultekin
          </a>
          <div className="flex gap-4">
            <a href="/" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Home
            </a>
            <a href="/pricing" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Pricing
            </a>
          </div>
        </div>
      </nav>

      {/* Success Content */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Success Icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 text-center mb-6">
            Payment Successful!
          </h1>
          <p className="text-xl text-gray-600 text-center mb-12">
            Thank you for booking your consultation. We're excited to work with you.
          </p>

          {/* Session ID (if available) */}
          {sessionId && (
            <div className="bg-gray-50 rounded-lg p-4 mb-8 text-center">
              <p className="text-sm text-gray-600 mb-1">Session ID</p>
              <p className="font-mono text-sm text-gray-900 break-all">{sessionId}</p>
            </div>
          )}

          {/* Next Steps */}
          <div className="space-y-6 mb-12">
            <Card className="p-6 border-0 shadow-sm">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Confirmation Email
                  </h3>
                  <p className="text-gray-600">
                    A confirmation email with your receipt and booking details has been sent to your email address. Please check your inbox and spam folder.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Schedule Your Consultation
                  </h3>
                  <p className="text-gray-600">
                    Our team will contact you within 24 hours to schedule your consultation at a time that works best for you. Please ensure your contact information is correct.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-0 shadow-sm">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Prepare for Your Session
                  </h3>
                  <p className="text-gray-600">
                    Before your consultation, please prepare any medical records, questions, or specific topics you'd like to discuss. This will help us make the most of your time together.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="bg-gray-50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Happens Next?</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">1. Confirmation</h3>
                <p className="text-gray-600">
                  You'll receive an email confirmation with your booking details and receipt within minutes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">2. Scheduling</h3>
                <p className="text-gray-600">
                  Our team will reach out to confirm your preferred consultation date and time. We'll work around your schedule.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">3. Preparation</h3>
                <p className="text-gray-600">
                  You'll receive a pre-consultation form and any necessary materials to help prepare for your session.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">4. Consultation</h3>
                <p className="text-gray-600">
                  Join your scheduled consultation via video call or phone. Dr. Gultekin will provide expert guidance and recommendations.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">5. Follow-up</h3>
                <p className="text-gray-600">
                  After your session, you'll receive a summary email with key points discussed and any recommended next steps.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="text-center">
            <p className="text-gray-600 mb-6">
              Have questions? We're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:contact@muratgultekin.com">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto">
                  Contact Support
                </Button>
              </a>
              <a href="/">
                <Button variant="outline" className="w-full sm:w-auto">
                  Return to Home
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">&copy; 2025 Dr. Murat Gultekin. All rights reserved.</p>
          <p className="text-sm">
            Payments are securely processed by Stripe. We never store your payment information.
          </p>
        </div>
      </footer>
    </div>
  )
}
