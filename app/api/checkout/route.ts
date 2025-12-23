import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// Initialize Stripe with the secret key from environment variables
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-11-20',
})

/**
 * POST /api/checkout
 * Creates a Stripe checkout session for purchasing consulting services
 * 
 * Request body:
 * - priceId: string - The Stripe price ID for the product
 * - quantity: number - Number of sessions/packages to purchase
 * 
 * Returns:
 * - sessionId: string - The Stripe checkout session ID for client-side redirect
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { priceId, quantity = 1 } = body

    // Validate required fields
    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      )
    }

    // Create a Stripe checkout session
    // This session handles the payment flow and redirects to success/cancel URLs
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: quantity,
        },
      ],
      mode: 'payment',
      // Success URL - where user is redirected after successful payment
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
      // Cancel URL - where user is redirected if they cancel payment
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/pricing`,
      // Customer email for receipt and communication
      customer_email: undefined,
    })

    // Return the session ID to the client
    // Client will use this to redirect to Stripe Checkout
    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Stripe checkout error:', error)
    
    // Handle Stripe-specific errors
    if (error instanceof Stripe.errors.StripeError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode || 500 }
      )
    }

    // Handle generic errors
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
