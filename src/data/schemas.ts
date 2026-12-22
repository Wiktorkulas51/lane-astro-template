import { z } from 'zod';

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const menuLinkSchema = linkSchema.extend({
  children: z.array(linkSchema).optional(),
});

const ctaSchema = linkSchema.extend({
  hoverLabel: z.string().min(1).optional(),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  locale: z.string().min(2),
});

export const companySchema = z.object({
  fullName: z.string().min(1),
  name: z.string().min(1),
  branding: z.object({
    icon: z.string().min(1),
    font: z.string().min(1),
    tagline: z.string().min(1),
    logoImage: z.string().min(1),
    favicon: z.string().min(1),
    logoSuffix: z.string().min(1),
  }),
  tagline: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  address: z.string().min(1),
  zipCode: z.string().min(1),
  city: z.string().min(1),
  hours: z.string().min(1),
  socials: z.record(z.string(), z.url()),
});

export const seoSchema = z.object({
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  defaultOgImage: z.string().min(1),
  index: z.boolean(),
  follow: z.boolean(),
  analytics: z.object({
    googleAnalyticsId: z.string(),
    googleTagManagerId: z.string(),
    clarityId: z.string(),
  }),
});

export const headerSchema = z.object({
  items: z.array(menuLinkSchema),
  cta: ctaSchema,
  aria: z.object({
    menuOpen: z.string().min(1),
    menuClose: z.string().min(1),
    menuExpand: z.string().min(1),
    navMain: z.string().min(1),
    drawer: z.string().min(1),
    language: z.string().min(1),
  }),
});

export const footerSchema = z.object({
  about: z.string().min(1),
  contactTitle: z.string().min(1),
  copyrightText: z.string().min(1),
  attribution: z.object({
    label: z.string().min(1),
    href: z.url(),
    prefix: z.string().min(1),
    linkLabel: z.string().min(1),
  }),
  aria: z.object({
    quickNav: z.string().min(1),
    legalDocs: z.string().min(1),
  }),
  columns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(linkSchema),
    }),
  ),
  legal: z.array(linkSchema),
  newsletter: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    placeholder: z.string().min(1),
    consent: z.string().min(1),
  }),
  promo: z.object({
    tagline: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
    imageSrc: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
});

export const breadcrumbsSchema = z.object({
  homeLabel: z.string().min(1),
  ariaLabel: z.string().min(1),
});

export const paginationSchema = z.object({
  ariaLabel: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const formMessagesSchema = z.object({
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  loadingTitle: z.string().min(1),
  loadingMessage: z.string().min(1),
  successTitle: z.string().min(1),
  errorTitle: z.string().min(1),
  resetLabel: z.string().min(1),
  retryLabel: z.string().min(1),
  successMessage: z.string().min(1),
  errorMessage: z.string().min(1),
  networkError: z.string().min(1),
  privacyNote: z.string().min(1),
  privacyLinkLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1).optional(),
  rodoConsent: z.string().min(1),
  /** Adres, na który formularz wysyła dane metodą POST. Pusty adres włącza tryb demo bez wysyłki. */
  endpoint: z.string().optional(),
  demoMessage: z.string().min(1).optional(),
  serviceField: z
    .object({
      name: z.string().min(1),
      label: z.string().min(1),
      placeholder: z.string().min(1),
      otherOption: z.string().min(1),
    })
    .optional(),
  defaultFields: z.array(
    z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.string().min(1),
      required: z.boolean(),
      placeholder: z.string().min(1),
      autoComplete: z.string().min(1).optional(),
      rows: z.number().int().positive().optional(),
    }),
  ),
});

export const cookieConsentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  acceptLabel: z.string().min(1),
  essentialLabel: z.string().min(1),
  settingsLabel: z.string().min(1),
  privacyHref: z.string().min(1),
});

export const legalSchema = z.object({
  updatedLabel: z.string().min(1),
  legalBackLabel: z.string().min(1),
  legalFaqTitle: z.string().min(1),
  legalFaqText: z.string().min(1),
  legalContactCta: z.string().min(1),
  legalContactHref: z.string().min(1),
});

export const lightboxSchema = z.object({
  closeLabel: z.string().min(1),
  alt: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  emptyLabel: z.string().min(1),
});

export const floatingBarSchema = z.object({
  ariaBackToTop: z.string().min(1),
  ariaCall: z.string().min(1),
  ariaEmail: z.string().min(1),
  backToTopLabel: z.string().min(1),
});

const imageSlotSchema = z.object({
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
  placeholder: z.string().min(1),
});

export const heroSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  /** Local reviewer photos (public paths), shown as avatars next to the rating. */
  avatars: z.array(z.string().startsWith('/')).min(1),
  /** Krótkie znaczniki pod nagłówkiem. */
  chips: z.array(z.string().min(1)).min(1),
  image: imageSlotSchema,
  imageNote: z.string().min(1),
});

export const servicesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: linkSchema,
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      href: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const proofSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  /** Oznaczenie, że liczby są demonstracyjne. Pokazywane wyraźnie przy wyniku. */
  demoNote: z.string().min(1),
  image: imageSlotSchema,
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(2),
  /** Porównanie szkoły ze średnią egzaminu WORD, np. praktyka B za pierwszym podejściem. */
  comparison: z
    .array(
      z.object({
        label: z.string().min(1),
        school: z.string().min(1),
        average: z.string().min(1),
      }),
    )
    .min(1),
  averageLabel: z.string().min(1),
  schoolLabel: z.string().min(1),
});

export const processSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  /** Podsumowanie trasy: łączny czas i koszt orientacyjny. */
  summary: z.object({
    timeLabel: z.string().min(1),
    time: z.string().min(1),
    costLabel: z.string().min(1),
    cost: z.string().min(1),
  }),
  steps: z
    .array(
      z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        time: z.string().min(1),
        cost: z.string().min(1),
      }),
    )
    .min(2),
});

export const testimonialsSchema = z.object({
  title: z.string().min(1),
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  demoNote: z.string().min(1),
  /** Nazwy grup opinii: kursanci i rodzice. Pole group w pozycji wskazuje grupę. */
  groupLabels: z.object({ students: z.string().min(1), parents: z.string().min(1) }),
  items: z.array(
    z.object({
      quote: z.string().min(1),
      author: z.string().min(1),
      avatar: z.string().startsWith('/'),
      role: z.string().min(1),
      category: z.string().min(1),
      group: z.enum(['students', 'parents']),
    }),
  ),
});

export const departuresSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  demoNote: z.string().min(1),
  /** Nagłówki kolumn tablicy odjazdów. */
  columns: z.object({
    date: z.string().min(1),
    category: z.string().min(1),
    mode: z.string().min(1),
    time: z.string().min(1),
    place: z.string().min(1),
    seats: z.string().min(1),
    price: z.string().min(1),
  }),
  /** Tekst zamiast liczby, gdy wolnych miejsc nie ma. */
  waitlistLabel: z.string().min(1),
  items: z.array(
    z.object({
      date: z.string().min(1),
      category: z.string().min(1),
      mode: z.string().min(1),
      time: z.string().min(1),
      place: z.string().min(1),
      seats: z.number().int().min(0),
      price: z.string().min(1),
    }),
  ),
});

export const categoriesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  labels: z.object({
    minAge: z.string().min(1),
    theory: z.string().min(1),
    practice: z.string().min(1),
    vehicle: z.string().min(1),
    recommended: z.string().min(1),
    details: z.string().min(1),
  }),
  items: z.array(
    z.object({
      tab: z.string().min(1),
      name: z.string().min(1),
      minAge: z.string().min(1),
      theoryHours: z.string().min(1),
      practiceHours: z.string().min(1),
      vehicle: z.string().min(1),
      description: z.string().min(1),
      href: z.string().min(1),
      image: imageSlotSchema,
      packages: z
        .array(
          z.object({
            name: z.string().min(1),
            price: z.string().min(1),
            recommended: z.boolean(),
            features: z.array(z.string().min(1)).min(3).max(5),
          }),
        )
        .min(2)
        .max(3),
    }),
  ),
});

export const instructorsSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  experienceLabel: z.string().min(1),
  categoriesLabel: z.string().min(1),
  items: z.array(
    z.object({
      name: z.string().min(1),
      categories: z.string().min(1),
      experience: z.string().min(1),
      teaching: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const faqSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  items: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
});

export const ctaSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  cta: ctaSchema,
});

/** Dokument prawny: treść w jednym polu body (akapity, "## " dla sekcji, "- " dla list) z placeholderami danych firmy. */
export const legalPageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  lastUpdated: z.string().min(1),
  body: z.string().min(1),
});

export const pageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  /** Krótka nazwa strony w okruszkach i w etykiecie nad tytułem. */
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  heroImage: z.object({ alt: z.string().min(1), note: z.string().min(1).optional() }).optional(),
  /** Teksty karty kontaktu, używane tylko na stronie kontaktu. */
  contactCard: z
    .object({
      title: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().min(1),
      hours: z.string().min(1),
      address: z.string().min(1),
    })
    .optional(),
  sections: z.array(
    z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
    }),
  ),
  cta: ctaSchema.optional(),
  /** Harmonogram kursu tydzień po tygodniu, tylko na stronach kategorii. */
  schedule: z
    .object({
      title: z.string().min(1),
      items: z.array(z.object({ title: z.string().min(1), body: z.string().min(1) })).min(5).max(7),
    })
    .optional(),
  /** Fakty o kursie: wiek, godziny, cena od, czas trwania. */
  facts: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).optional(),
  /** Najczęstsze pytania na stronie kategorii. */
  faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).optional(),
});
