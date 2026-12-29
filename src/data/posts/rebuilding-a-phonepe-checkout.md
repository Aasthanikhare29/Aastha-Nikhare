Alpha Adventures takes payments through PhonePe. Our checkout was written for PhonePe's older system, which signs each request with a secret key. The account we were given only worked with the newer one. The code was fine, and it could never go live.

So in October 2026 I rewrote it.

## The new flow
1. **Token:** our server asks PhonePe for a short-lived pass and keeps it until just before it expires.
2. **Order:** it creates a payment for the exact amount.
3. **Checkout:** the guest pays on PhonePe's own page.
4. **Check:** our server asks PhonePe what really happened.
5. **Booking:** only then does the booking count as paid.

## Don't trust the way back
After paying, the guest is sent back to our site. It's tempting to treat that as success. But anyone can open a web address, and a phone can lose signal halfway through.

```js
// Simplified. The address someone returns to is never proof.
const payment = await askPhonePe(orderId);
if (payment.state === "COMPLETED" && payment.amount === booking.amount) {
  await confirm(booking);
}
```

PhonePe also sends its own message when a payment finishes, in case the guest closes the tab. That message is checked too, and it leads to the same question: what does PhonePe say about this order?

## Keeping the change small
The rest of the booking code only knew a few functions by name. I kept those names and replaced what was inside, so the booking pages didn't have to change.

## Testing both endings
I made a full booking in PhonePe's test mode, from choosing a trek to a confirmed booking. Then I made one fail on purpose. A payment test that only covers success misses the half that costs people money.

## Why the message is checked
When a payment finishes, PhonePe sends our server a message. Anyone who finds that address could send a fake one that says "paid".

So each message carries a code made from a name and password that only PhonePe and our server know. If the code doesn't match, the message is ignored. And even when it does match, we don't take its word for it. It only means "go and look", and the server asks PhonePe directly.

## Paid once, counted once
There are now two ways to hear about the same payment: the guest coming back, and the message. They can arrive in either order, or at the same moment.

The step that marks a booking as paid is built so that running it twice does nothing the second time. That's worth getting right early. A guest who gets two confirmations is confused. A guest whose payment is counted twice is a bookkeeping problem.

## The tests I wrote
- A genuine message is accepted
- A wrong name or password is refused
- A cut-off or missing code is refused
- With nothing set up, everything is refused

The last one is easy to forget. If someone deploys the site without the settings, the safe answer is no, not yes.

## Before it goes live
Test mode and real payments use different addresses and different keys, and one setting switches between them. I left a checklist with the change: which address to register with PhonePe, which events to turn on, and which settings to change.

It isn't exciting to write. But the person who switches on real payments may not be me, and it may be weeks later. They shouldn't have to read my code to do it.

## Lessons
- Let the payment company be the only judge of a payment
- Keep the outside of a module steady while you replace the inside
- Test the failure as carefully as the success

The next step was [pricing rooms fairly](/blog/pricing-a-trek-room-by-room). The project is [here](/projects/alpha-adventures).
