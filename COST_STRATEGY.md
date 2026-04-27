# Cost Strategy

Do not preload unnecessary credits.

Use:
- Vercel free tier initially
- MediaPipe free
- JS rule engine free
- CSS/Canvas overlays free
- Treatwell/Planity links free

Costs only begin when:
- Stripe processes payments
- image generation API is called

Target base offer:
€14.99

Allowed cost per paid base user:
- Stripe: ~€0.50-€0.80
- Image API: keep under €1.50-€2.00
- Gross margin target: 75%+

Generation strategy:
- Free preview: no paid generation
- Base paid: 2-4 generated images
- Upsell: 8-12 generated images

If generation is too expensive, move more visuals into upsell.
