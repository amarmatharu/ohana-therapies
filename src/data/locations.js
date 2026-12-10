// Per-city content for location landing pages. Each page has unique copy and
// neighborhoods so the pages are genuinely distinct (not thin "doorway" pages).
// Service area is ONLY San Jose, Santa Clara, Fremont, and Milpitas.

const locations = [
  {
    slug: 'aba-therapy-san-jose',
    city: 'San Jose',
    title: 'In-Home ABA Therapy in San Jose, CA | Ohana Therapies',
    description:
      'In-home ABA therapy for children with autism across San Jose, CA. Family-centered care with insurance support. Join the Ohana Therapies waitlist.',
    intro:
      'Ohana Therapies brings compassionate, in-home ABA (Applied Behavior Analysis) therapy to families throughout San Jose. Our therapists come to you — there is no public clinic — so your child receives individualized care in the environment where they feel most comfortable.',
    areasLine:
      'We serve families across San Jose, from the historic neighborhoods on the west side to the growing communities in the east and south.',
    neighborhoods: [
      'Willow Glen',
      'Almaden Valley',
      'Evergreen',
      'Berryessa',
      'Cambrian Park',
      'Rose Garden',
      'Silver Creek',
      'Santa Teresa',
      'Blossom Valley',
      'North San Jose',
    ],
    whyCity:
      'San Jose families choose Ohana because we meet them where they are — literally. Instead of navigating traffic to a clinic, your child receives one-on-one ABA therapy at home, and caregivers get hands-on training so progress continues every day of the week.',
    faqs: [
      {
        question: 'Do you provide in-home ABA therapy throughout San Jose?',
        answer:
          'Yes. Our behavior technicians and supervisors travel to families across San Jose — including Willow Glen, Almaden Valley, Evergreen, Berryessa, and surrounding neighborhoods — so your child can learn at home.',
      },
      {
        question: 'How soon can we start ABA therapy in San Jose?',
        answer:
          'Availability varies by area and insurance. The fastest way to get started is to join our waitlist — our team will reach out to walk you through insurance verification and scheduling.',
      },
    ],
  },
  {
    slug: 'aba-therapy-santa-clara',
    city: 'Santa Clara',
    title: 'In-Home ABA Therapy in Santa Clara, CA | Ohana',
    description:
      'Family-centered, in-home ABA therapy for children with autism in Santa Clara, CA. Insurance support available. Join the Ohana Therapies waitlist.',
    intro:
      'Ohana Therapies provides in-home ABA therapy for children with autism throughout Santa Clara. Our in-home model removes the clinic commute and fits therapy into the rhythm of your day, right where your child lives and plays.',
    areasLine:
      'From the neighborhoods around Santa Clara University to the newer communities near Rivermark and along El Camino Real, our team serves families across the city.',
    neighborhoods: [
      'The Old Quad',
      'Rivermark',
      'Santa Clara University area',
      'Downtown Santa Clara',
      'Central Santa Clara',
      'Northside',
      'El Camino Real corridor',
    ],
    whyCity:
      'Santa Clara families value the convenience and consistency of in-home care. Your child works with a dedicated team on a personalized plan, and because sessions happen at home, the skills they build transfer naturally to daily routines.',
    faqs: [
      {
        question: 'Is your ABA therapy available across Santa Clara?',
        answer:
          'Yes. We provide in-home ABA therapy throughout Santa Clara, from the Old Quad and downtown to Rivermark and the neighborhoods along El Camino Real.',
      },
      {
        question: 'Do you accept insurance for ABA therapy in Santa Clara?',
        answer:
          'We currently accept Santa Clara Family Health Plan, Cigna, and Anthem, and we handle the insurance paperwork so you can focus on your child. Contact us if your plan is not listed.',
      },
    ],
  },
  {
    slug: 'aba-therapy-fremont',
    city: 'Fremont',
    title: 'In-Home ABA Therapy in Fremont, CA | Ohana Therapies',
    description:
      'In-home ABA therapy for children with autism in Fremont, CA. Individualized, family-centered autism care with insurance support. Join our waitlist.',
    intro:
      'Ohana Therapies offers in-home ABA therapy for children with autism throughout Fremont. Our team provides individualized autism support in the comfort of your own home — no public clinic visit required.',
    areasLine:
      'We serve families across Fremont’s districts, from the historic Niles and Centerville areas to the growing communities near Warm Springs and Mission San Jose.',
    neighborhoods: [
      'Mission San Jose',
      'Irvington',
      'Niles',
      'Centerville',
      'Warm Springs',
      'Ardenwood',
      'Cherry-Guardino',
    ],
    whyCity:
      'Fremont families appreciate that our therapists come to them and take the time to understand each family’s culture and routines. Personalized, in-home ABA means your child learns real-world skills in the setting that matters most — home.',
    faqs: [
      {
        question: 'Do you offer in-home ABA therapy in Fremont?',
        answer:
          'Yes. Our team provides in-home ABA therapy across Fremont, including Mission San Jose, Irvington, Niles, Centerville, and Warm Springs.',
      },
      {
        question: 'How do we get started with ABA therapy in Fremont?',
        answer:
          'Join our waitlist and our team will contact you to guide you through insurance verification, scheduling, and building your child’s individualized program.',
      },
    ],
  },
  {
    slug: 'aba-therapy-milpitas',
    city: 'Milpitas',
    title: 'In-Home ABA Therapy in Milpitas, CA | Ohana Therapies',
    description:
      'In-home ABA therapy for children with autism in Milpitas, CA. Family-centered care with insurance support. Join the Ohana Therapies waitlist.',
    intro:
      'Ohana Therapies provides in-home ABA therapy for children with autism in Milpitas. Our therapists travel to your home so sessions fit naturally into your family’s day — there is no clinic drop-off or public office visit.',
    areasLine:
      'We serve families across Milpitas, including established neighborhoods near the Midtown area and communities throughout the city.',
    neighborhoods: [
      'Midtown Milpitas',
      'North Milpitas',
      'South Milpitas',
      'McCarthy Ranch area',
      'Calaveras area',
      'Hillside neighborhoods',
    ],
    whyCity:
      'Milpitas families choose Ohana for the same reason families in neighboring San Jose and Fremont do: consistent, in-home ABA with caregiver coaching, delivered by a team that comes to you.',
    faqs: [
      {
        question: 'Do you provide in-home ABA therapy in Milpitas?',
        answer:
          'Yes. Ohana Therapies offers fully in-home ABA therapy for families living in Milpitas. Our therapists come to your home so your child can learn in a familiar setting.',
      },
      {
        question: 'How do we get started with ABA therapy in Milpitas?',
        answer:
          'Join our waitlist and our team will reach out to walk you through insurance verification, scheduling, and next steps for your child’s program.',
      },
    ],
  },
];

export default locations;
