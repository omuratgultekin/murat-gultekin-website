'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check, Loader2 } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'

// Initialize Stripe - loads the Stripe.js library
// The publishable key is public and safe to expose in client-side code
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

/**
 * Pricing page with Stripe integration
 * Displays consulting service packages and handles payment processing
 */
export default function PricingPage() {
  // State management for checkout process
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  /**
   * Handles the checkout process when user clicks "Book Now"
   * 1. Calls the backend API to create a Stripe checkout session
   * 2. Redirects to Stripe Checkout
   * 3. User completes payment on Stripe's secure page
   */
  const handleCheckout = async (priceId: string, packageName: string) => {
    try {
      setLoading(priceId)
      setError(null)

      // Call our backend API to create a checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          priceId: priceId,
          quantity: 1,
        }),
      })

      // Handle API errors
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create checkout session')
      }

      const { sessionId } = await response.json()

      // Load Stripe and redirect to checkout
      const stripe = await stripePromise
      if (!stripe) {
        throw new Error('Failed to load Stripe')
      }

      // Redirect to Stripe Checkout with the session ID
      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: sessionId,
      })

      // Handle Stripe redirect errors
      if (stripeError) {
        throw new Error(stripeError.message)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred'
      setError(errorMessage)
      console.error('Checkout error:', err)
    } finally {
      setLoading(null)
    }
  }

  // Pricing packages with features
  const packages = [
    {
      name: 'Single Consultation',
      description: 'One-on-one professional consultation',
      price: 15000,
      priceId: 'price_single_consultation',
      duration: '1 hour',
      features: [
        'One-on-one consultation',
        'Professional medical advice',
        'Case review and discussion',
        'Follow-up email summary',
        'Access to resources',
      ],
      highlighted: false,
    },
    {
      name: 'Package - 3 Sessions',
      description: 'Three consultations with priority support',
      price: 40000,
      priceId: 'price_package_3_sessions',
      duration: '3 hours total',
      features: [
        'Three one-hour consultations',
        'Priority scheduling',
        'Detailed case analysis',
        'Personalized recommendations',
        'Email support between sessions',
        'Resource library access',
        'Save 10% vs single sessions',
      ],
      highlighted: true,
    },
    {
      name: 'Package - 6 Sessions',
      description: 'Comprehensive program with ongoing support',
      price: 72000,
      priceId: 'price_package_6_sessions',
      duration: '6 hours total',
      features: [
        'Six one-hour consultations',
        'Priority scheduling',
        'Comprehensive case analysis',
        'Detailed treatment planning',
        'Unlimited email support',
        'Resource library access',
        'Monthly progress reviews',
        'Save 20% vs single sessions',
      ],
      highlighted: false,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <a href="/" className="font-semibold text-gray-900">
            Dr. Murat Gultekin
          </a>
          <div className="flex gap-4">
            <a href="/#about" className="text-sm text-gray-600 hover:text-gray-900 transition">
              About
            </a>
            <a href="/#expertise" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Expertise
            </a>
            <a href="/pricing" className="text-sm text-gray-900 font-medium">
              Pricing
            </a>
            <a href="/#contact" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6">
            Professional Consulting Services
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Expert guidance from a distinguished gynecological oncologist
          </p>
          <p className="text-lg text-gray-500">
            Secure payment processing powered by Stripe
          </p>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        </div>
      )}

      {/* Pricing Cards */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card
                key={pkg.name}
                className={`relative flex flex-col p-8 border-2 transition-all ${
                  pkg.highlighted
                    ? 'border-blue-600 shadow-lg scale-105'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {/* Highlighted Badge */}
                {pkg.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Package Info */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 mb-6">{pkg.description}</p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-gray-900">
                      ${(pkg.price / 100).toFixed(0)}
                    </span>
                    <span className="text-gray-600">USD</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-2">{pkg.duration}</p>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  onClick={() => handleCheckout(pkg.priceId, pkg.name)}
                  disabled={loading === pkg.priceId}
                  className={`w-full py-6 text-lg font-semibold transition-all ${
                    pkg.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {loading === pkg.priceId ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin inline" />
                      Processing...
                    </>
                  ) : (
                    'Book Now'
                  )}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                How does the payment process work?
              </h3>
              <p className="text-gray-600">
                We use Stripe for secure payment processing. After clicking "Book Now," you'll be redirected to Stripe's secure checkout page where you can enter your payment information. All transactions are encrypted and PCI-compliant.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-600">
                We accept all major credit and debit cards (Visa, Mastercard, American Express, Discover) through Stripe. Additional payment methods may be available depending on your location.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Can I reschedule my consultation?
              </h3>
              <p className="text-gray-600">
                Yes, consultations can be rescheduled with at least 48 hours notice. Please contact us via email to arrange a new time that works for both parties.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Is there a refund policy?
              </h3>
              <p className="text-gray-600">
                Refunds are available within 7 days of purchase if the consultation has not yet been scheduled. Please contact us for refund requests or to discuss alternative arrangements.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                How will I receive my invoice?
              </h3>
              <p className="text-gray-600">
                An invoice will be automatically sent to your email address after successful payment. You can also download your invoice from your Stripe account.
              </p>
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
