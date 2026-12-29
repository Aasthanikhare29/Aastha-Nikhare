"How much is this trek?" sounds like it has one answer. By December 2026, the price of a trip on Alpha Adventures could depend on the date, who shares a room, the pickup point, add-ons, coins, tax and whether you pay now or later.

I worked on that checkout for most of the month.

## The first mistake
Trek teams set a base price, then rates for single, double and triple sharing. At first the room rate replaced the trek price. That meant changing the base price did nothing once a trek had rooms.

The fix was to add the room to the trek price for each person, and show the two on separate lines.

## The order of a price
1. **Trek:** the price for that departure.
2. **Rooms:** each person's sharing rate.
3. **Extras:** add-ons and pickup.
4. **Tax:** added to the whole booking.
5. **Coins:** Travel Coins the guest wants to use.
6. **Now or later:** the full amount, or part of it today.

## One calculator
The page shows a total while you choose. The server works out the total that gets charged. If those two ever disagree, someone is upset. So the server always has the final word, and tests run both and compare the answers.

## Changing prices mid-booking
Someone can be choosing a room at the moment the team renames it.

- A new name doesn't stop the booking
- A new price does, and the guest sees it before paying
- Old receipts keep the name and price they had

## Small words, big difference
The option to pay part now says "Book now & pay remaining amount later", with the amount for today and the balance written underneath. People shouldn't need to do sums to know what leaves their account.

## Letting the team name things
At first there were three fixed kinds of room: single, double and triple. Real trips don't always fit into three.

Now the team can add up to 20 options for each trek. Each one has a name, how many people it sleeps, a price and an optional lower price. They also decide what's picked at the start: the cheapest that fits, or a room they choose.

The same goes for pickup points. The team can mark one as the default. If they don't, and there's more than one, the guest has to choose. Where someone is getting picked up isn't something to guess.

## Coins you can follow
Travel Coins are credit a guest can spend on a later trip. Credit makes people suspicious, so I wanted it to be easy to follow.

- Every coin added or used is listed, with the reason
- You choose whether to use them, and see what's left
- If a trip is cancelled, the coins you used come back

They work whether someone pays in full, pays part now, or is settling the balance.

## Tax without surprises
The last thing I added was tax for each trek. If a trek has a rate, the checkout shows the subtotal, the tax and the total on separate lines. If it doesn't, the line isn't there at all, because "Tax: ₹0" only makes people wonder.

The same amount appears on the page, in the confirmation email and in what the team sees. Three places that say the same thing are worth more than one that's beautifully designed.

## How I tested it
Prices are worked out in the database, so testing only the page would have missed the point. The tests build a small copy of the database, with every change we've ever made to it, and run real bookings through both sides. If the page and the database disagree by a rupee, the test fails.

## Lessons
- Show how a total is made, not just the total
- Calculate money in one place
- A receipt is a record, so it should never change

Read about [the payment itself](/blog/rebuilding-a-phonepe-checkout), or see [the project](/projects/alpha-adventures).
