# Stripe Integration Setup Guide

This website includes Stripe payment processing for consulting service bookings. Follow these steps to set up Stripe billing.

## Prerequisites

- A Stripe account (create one at https://stripe.com)
- Access to your Stripe Dashboard

## Step 1: Get Your Stripe API Keys

1. Go to https://dashboard.stripe.com/apikeys
2. You'll see two keys:
   - **Publishable Key** (starts with `pk_test_` or `pk_live_`)
   - **Secret Key** (starts with `sk_test_` or `sk_live_`)

**Important**: 
- Use `test` keys for development
- Use `live` keys for production
- Never share your Secret Key

## Step 2: Create Products and Prices in Stripe

You need to create products and prices in Stripe Dashboard that match the pricing page.

### Product 1: Single Consultation
1. Go to https://dashboard.stripe.com/products
2. Click "Add product"
3. Fill in:
   - **Name**: Single Consultation
   - **Description**: One-on-one professional consultation
   - **Price**: $150.00 USD
   - **Billing period**: One-time
4. Click "Save product"
5. Copy the **Price ID** (starts with `price_`)

### Product 2: Package - 3 Sessions
1. Click "Add product"
2. Fill in:
   - **Name**: Package - 3 Sessions
   - **Description**: Three consultations with priority support
   - **Price**: $400.00 USD
   - **Billing period**: One-time
3. Click "Save product"
4. Copy the **Price ID**

### Product 3: Package - 6 Sessions
1. Click "Add product"
2. Fill in:
   - **Name**: Package - 6 Sessions
   - **Description**: Comprehensive program with ongoing support
   - **Price**: $720.00 USD
   - **Billing period**: One-time
3. Click "Save product"
4. Copy the **Price ID**

## Step 3: Update Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and fill in your Stripe keys:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
   STRIPE_SECRET_KEY=sk_test_your_secret_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. Replace the price IDs in `app/pricing/page.tsx`:
   - Find `price_single_consultation` and replace with your actual Price ID
   - Find `price_package_3_sessions` and replace with your actual Price ID
   - Find `price_package_6_sessions` and replace with your actual Price ID

## Step 4: Test the Integration

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to http://localhost:3000/pricing

3. Click "Book Now" on any package

4. You should be redirected to Stripe Checkout

5. Use Stripe test card numbers:
   - **Visa**: 4242 4242 4242 4242
   - **Mastercard**: 5555 5555 5555 4444
   - **Amex**: 3782 822463 10005
   - **Expiry**: Any future date (e.g., 12/25)
   - **CVC**: Any 3 digits (e.g., 123)

6. After successful payment, you'll be redirected to the success page

## Step 5: Set Up Webhooks (Optional but Recommended)

Webhooks allow Stripe to notify your server about payment events.

1. Go to https://dashboard.stripe.com/webhooks
2. Click "Add endpoint"
3. Enter your endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen for:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
5. Click "Add endpoint"
6. Copy the **Signing Secret**
7. Add to `.env.local`:
   ```
   STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
   ```

## Step 6: Deploy to Production

When deploying to production:

1. Switch to **live** Stripe keys (not test keys)
2. Update environment variables in your hosting platform
3. Update `NEXT_PUBLIC_APP_URL` to your production domain
4. Test with real payments (small amounts)
5. Monitor Stripe Dashboard for transactions

## File Structure

```
app/
  api/
    checkout/
      route.ts          # Creates Stripe checkout sessions
    webhooks/
      stripe/
        route.ts        # Handles Stripe webhook events (optional)
  pricing/
    page.tsx            # Pricing page with Stripe integration
  success/
    page.tsx            # Success page after payment
```

## API Endpoints

### POST /api/checkout
Creates a Stripe checkout session

**Request**:
```json
{
  "priceId": "price_xxx",
  "quantity": 1
}
```

**Response**:
```json
{
  "sessionId": "cs_test_xxx"
}
```

## Troubleshooting

### "Failed to load Stripe"
- Check that `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is set correctly
- Verify the key starts with `pk_test_` or `pk_live_`

### "Price ID is required"
- Make sure you've updated the price IDs in `app/pricing/page.tsx`
- Verify the price IDs match those in your Stripe Dashboard

### "Failed to create checkout session"
- Check that `STRIPE_SECRET_KEY` is set correctly
- Verify the key starts with `sk_test_` or `sk_live_`
- Check server logs for detailed error messages

### Payment not processing
- Use Stripe test cards (see Step 4)
- Check Stripe Dashboard for payment attempts
- Verify webhook configuration if using webhooks

## Security Best Practices

1. **Never commit `.env.local`** - it's in `.gitignore`
2. **Use environment variables** for all sensitive keys
3. **Validate on the backend** - don't trust client-side validation
4. **Use HTTPS** in production
5. **Implement webhooks** for reliable payment confirmation
6. **Monitor Stripe Dashboard** for suspicious activity

## Support

- Stripe Documentation: https://stripe.com/docs
- Stripe Support: https://support.stripe.com
- Next.js Stripe Integration: https://stripe.com/docs/stripe-js/react

## Next Steps

1. Set up email notifications for successful bookings
2. Implement a booking calendar system
3. Add customer portal for managing subscriptions
4. Set up automated invoice emails
5. Implement refund handling
