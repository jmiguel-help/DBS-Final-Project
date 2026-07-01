import { Look, Product, Plan, FaqItem, OccasionOption } from './types';

export const ARCHIVE_LOOKS: Look[] = [
  {
    id: 'look-1',
    title: 'The Cashmere Column',
    subtitle: 'Minimalist elegance, knit column dress with posture extension.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDX-yJRGtnWL9M9RbetqYEn0LpodRpdya-Q7nTy66WsO3ZwouaCkRDhMhLJwfoRnfFzSFtWAaZ4mfiDFNTo1k2uK7Mg9XNYdDBCs3XXh2hKUFG_khLGnM7fZ5_KrVcHf72vWZNiZhh56aRY4PxBjL8S5ObMDTWWOWJqmv9uYqL874GyzJ13PPwL6XNGKA52biATgHL9L78-H1ztdlvFjlmZDxTxW-zIp9IyhsNRx_0X-PVOLu0FDOZXLFrHpdb6ZpNErkJ4RAm5wO6A',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Minimalist', 'Fine Dining', 'Athletic Structure'],
    vibe: 'Minimalist',
    occasion: 'Fine Dining',
    shape: 'Athletic Structure'
  },
  {
    id: 'look-2',
    title: 'Structural Volumes',
    subtitle: 'Sharp tailoring with pleated geometric elements and raised collars.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNak28i2drWpL96limslevGNcnghHNDyaRkc7UaWfaDdefqz0QgYUiFIBod3XcrSp1XWLorFbex1m92S72Ou354p6lu19FgmaA924v1SdZ3WCNqkRnXnvQYuTEa3QHLHwg1YLOv5EfmECfwVfIOSm_svJlDHfY42nV02EvawqqB0CruvpbU42otdA23Gt23qt0JJW9A5Xv_oSa6Qh0FNRM4iyHrxEgaKtC5F4Bge_HrESFY_7D1tGvpVr_jciSHX1GPTYQNlHXASdv',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Brutalist', 'Gallery Opening', 'Hourglass Architecture'],
    vibe: 'Brutalist',
    occasion: 'Gallery Opening',
    shape: 'Hourglass Architecture'
  },
  {
    id: 'look-3',
    title: 'Utility Layering',
    subtitle: 'High-density tech weaves paired with unstructured drapes.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTU95DjlfblUxXuc78NgS3l2RQC0J9rXIAI8mzdVpfnocq-kzcbxV7zurWUsZtz9CKBK35F6gKC2Ahl0RDR3wuCjVL1qaid3amr-JjihPzmDVra8v_pAbGmq7GfSdR7Y6DgQReC6upDCXbJYRTQM4gtX1ZhtkN-nf80gk7L23F6GzhoZKPnr_qKcL-MJ-lKguv4rYrMdKY12ijXwPeXhIUTZ_WR20axUcO8-yL8cn1Q3_P-rWSuWJVtIzitSRDnwXx6XKvkkAx6lUt',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Industrial', 'High Tea', 'Petite Frame'],
    vibe: 'Industrial',
    occasion: 'High Tea',
    shape: 'Petite Frame'
  },
  {
    id: 'look-4',
    title: 'Concrete Mimicry',
    subtitle: 'Double-face wool blazer in architectural gray scales.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyGlpOKn5b82TeYVfuO0iAYI9Jh2Xi8O78XdWueafWCIhs_D1pmLpWmfFdUpX2Uc4gdfqJBlH7NJOe6720a7SHZ_0FJo8gI-7Ik0_wZRAzafE2MtVjtTUWd0NaYb6r9YHbCqa0S5qQLsLHJatGi5A3OyNrhBkiFtLvYL_DfMp9rEszFLvSKWwNV-3er6gXUHeJk7xl96EXOy5HvTRcOwwh6SWNR3HSkWLxC0Fp49_DPrK3g2-O0JaOZr5gaKx19HHX8ytdmxGA982V',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Brutalist', 'Gala Reception', 'Tall Elegant'],
    vibe: 'Brutalist',
    occasion: 'Gala Reception',
    shape: 'Tall Elegant'
  },
  {
    id: 'look-5',
    title: 'Violet Fluidity',
    subtitle: 'Asymmetric silk-satin twist draping that dances with low drafts.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIH3uYSRGhzpVdf9GACzx1f_hPSv01i5HsRSKyEOt5TUF-rjrNFXqKM9jQi0olx0DvCWb6wuvahC_w3wlkEURodbxrK-1Ep1XH4yrTnTyTjBi4XnYnzuCyN-z0k5nLPGWvJQouAte8Znku1CgcWgaWmEOiVshiWUtewaGXVw74jT5epiwdf0St78Ghj1HBnYD4Giebs4KPe1ZMwzkHSThN7wTEphLcFXmD25fncWcQXHFV9dTJnotbivppDQ-NE6nlmQByBhryAiRF',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Organic', 'Cocktail Lounge', 'Hourglass Architecture'],
    vibe: 'Organic',
    occasion: 'Cocktail Lounge',
    shape: 'Hourglass Architecture'
  },
  {
    id: 'look-6',
    title: 'Gallery Column',
    subtitle: 'Sleek crepe outerwear offering an pristine structural line.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABwplcT6DGq3rKIG9AF4o2GypvwujlQgny6TjvApQcf6LLFDy7eDi49yF8DZqxmyyywsV7AT4Yp61QLZOCNkngW12ftwlawGAWOlFS0i9o_FcIT5jmZ_nxKlVUASftn6BaKOz0l2BmIf3FvuQQxRs5Jh7jIOCnw7WJohQY6foOwK7tNwfKznwXBLf0JDbj5yS-hx1sI1muozq8N9cDKi8ydvdIGeP9e0nuT88NqjlspS5kPgXROEKcX_NIaXyPCiZwsnVxz_W7y0A4',
    aspectRatio: 'aspect-[3/4]',
    tags: ['Minimalist', 'Gallery Opening', 'Tall Elegant'],
    vibe: 'Minimalist',
    occasion: 'Gallery Opening',
    shape: 'Tall Elegant'
  }
];

export const CURATED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    brand: 'Alexander McQueen',
    name: 'Asymmetrical Draped Wool Dress',
    price: '$2,890',
    matchScore: 98,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4ePJbJmaL_q3t_oOH4u73apXPCc8n8fUXWy3SQRIbYl5KX3fbPI1qBb15Ym4TlN9xbwn2l_kPs_o2Oy0HJVIL1VZklfVgOMiKhGHnleSisedwFwIhN6MfIG23A9-0ciPjP7PCcH-JJ_9KxC0XgIphasaWbTWQsV-XNQ05UeeDks9_yUqGWDvmgG2Gzzfl1XIJv-myP_iFWGODfO48B5cwVXis0ebvKkXaLi0HUBF_oyXx4bz6Znratqanh0AWw2MezhjI94PpJGbV',
    tags: ['Dress', 'Formal', 'Drape'],
    compatibilityReason: 'Enhances shoulder alignment and provides dramatic vertical lines for an elongated frame.'
  },
  {
    id: 'prod-2',
    brand: 'Saint Laurent',
    name: 'Sharp Shoulder Tuxedo Jacket',
    price: '$3,590',
    matchScore: 95,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD84u5HxROkbOru1h0yt_XKE9HLS8QdafeAQEV5ABd0Akylp_11w3LF1BDDt7FAHvbTRLI55PYEtgyBIeQKYN3iriBnlkV8ZA1cLN3BF7KWs8cTb0naPnHhz2LHMORhAK93iSM91Z3J-SvVp7shmm3mHox1ZeJtSzRNvIJe3KFEbKRQYvV-Idwp8U58Xp5ZLbb0BabIuJrlHIKySr0Bxi7dnbW26W-O0wJ9dgiIryVW07G9qIsgk-lYaGQqub_OP81A8YNWDwXsnBMA',
    tags: ['Outerwear', 'Tailored', 'Sharp'],
    compatibilityReason: 'Broad shoulder structure creates a highly balanced contrast with tapered denim or structural column trousers.'
  },
  {
    id: 'prod-3',
    brand: 'The Row',
    name: 'Minimalist Floor-Length Cashmere Coat',
    price: '$5,200',
    matchScore: 94,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRJ5gpeck6UQ41iUAxvWe0_C4ElghVH6C_RHJSbfMVL4P_s_172ApcjD_eTlJlpLqmjW5ZwH-9ViPAeiK-7J2FHLZhuj_8oAakVTypdMFbhTmDZFrdFiGJrogoEd6rG_6X3SAqZ66r_ACvjsQQeur2lIV4RuTI-PUXOvJ4VL7-Pn0Xdvg9-RmIkfDPnXzDFES7pSRqX25YcOMtAQTrwYqymtL-hfoNWG8uIOzGekQcocprR00CPZnzMw3xsEqiACS8t5fxi5Weo1gE',
    tags: ['Outerwear', 'Cashmere', 'Relaxed'],
    compatibilityReason: 'Unstructured drape complements relaxed proportions, ideal for high-vibe art venue entries.'
  },
  {
    id: 'prod-4',
    brand: 'Amina Muaddi',
    name: 'Structural Heel Patent Sandals',
    price: '$1,050',
    matchScore: 91,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXu0dztbw9jIp6EUsuZOHptFI1LauMr4Acmc0OcCTmHBiF7KTNuZRk-jQI51wVWOS19NzWssLbw3LfYxj_-LJoxglnHkYG1M14gus2pdiSAwBv6fqivSCcw7jh-a5hhNrtCs70E0l_CXUL-j3uBMOhionFB8xsLlebDt8mOZ__-LqeNoHvfR_9A4vpKz7ePkaeURnngN2QYgLL4u7N-jiBWE5S4aR1H454SQO_qrUdlWXtlq1DyUI6guXdZrHDdyfQjrIGyfoSAdJ3Q3',
    tags: ['Footwear', 'Heels', 'Geometric'],
    compatibilityReason: 'Brutalist geometric heel anchors structural drape ensembles, creating posture alignment.'
  },
  {
    id: 'prod-5',
    brand: 'Khaite',
    name: 'Ribbed Knit Midi Dress in Midnight',
    price: '$1,480',
    matchScore: 92,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6EKn5jpygtd_RT8aFDa8llqp_lo89GtEBR0rLaoCXdQkI0V7naNp3vPUlJlTBTnWmzFjbQu1Q3QnIsqy9-UHsU58l09K2xwCw-pGYQe9yYMq_x5b1W_VRX652YzMRWMXVnfDAHO5zzGaofPF2oTv87wifprlLUwCOMiAhsC0K7ndYUaXxzuwAl42TcwpCuW_wNDlQsr07dselaay6y9Auhi5gKy9e_hmR0X8yrWuJD5IIM3cFvy98_JPDYLuOIx0_gFyvWOoJru9y',
    tags: ['Dress', 'Knit', 'Column'],
    compatibilityReason: 'Sculptural heavy knit creates soft vertical ribbing that highlights posture and fluid stride curves.'
  }
];

export const PRICING_PLANS: Plan[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: '$25',
    period: 'mo',
    description: 'A foundational tier for the style-conscious individual. Includes standard scanners and digital lookbooks.',
    isPopular: false,
    features: [
      'Standard Body Proportion Analysis',
      '15 AI-Curated Venue Outfits / Month',
      'Access to Digital Lookbook Archive',
      'Email Styling Advisory Support',
      'Basic Retail Compatibility Checks'
    ]
  },
  {
    id: 'couture',
    name: 'Couture',
    price: '$150',
    period: 'mo',
    description: 'A complete luxury experience with priority scanning, premium advisors, and bespoke tailoring concierge.',
    isPopular: true,
    badge: 'Premier Choice',
    features: [
      'High-Fidelity Telemetry Body Scan',
      'Unlimited AI-Venue Synthesis',
      'Direct Bespoke Concierge Access',
      'Exquisite Physical Fabric Swatches',
      'Same-Day Designer Previews',
      'Private Collection VIP Invites'
    ]
  },
  {
    id: 'atelier',
    name: 'Atelier',
    price: '$75',
    period: 'mo',
    description: 'An elevated tier with extended venue synthesis and advanced sizing compatibility rules.',
    isPopular: false,
    features: [
      'Continuous Sizing Synchronization',
      '50 Venue & Architecture Synthesis Runs',
      'Early Access to Trend Archives',
      'Direct Partner Store Reservations',
      'Advanced Posture Compensation Sizing'
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How does the telemetry body proportions scanner operate?',
    answer: 'Our advanced client-side camera scanning interface detects proportional landmarks (such as biacromial shoulder width and pelvic hip ratios) to map your anatomical landscape. It identifies your skeletal composition to ensure tailored silhouettes drape impeccably.'
  },
  {
    id: 'faq-2',
    question: 'What is Venue & Vibe Analysis?',
    answer: 'Silhouette is built on contextual synthesis. We analyze your destination—whether a mid-century modern pavilion or beachside bistro—to match raw materials, color values, and structural shapes with the surrounding interior design.'
  },
  {
    id: 'faq-3',
    question: 'Can I integrate my existing retail memberships?',
    answer: 'Yes. With our Couture and Atelier tiers, your profile links directly to luxury retailers, syncs current sizes, reserves private fitting suites, and recommends real boutique acquisitions in real time.'
  },
  {
    id: 'faq-4',
    question: 'Is my scan privacy preserved?',
    answer: 'Absolutely. All landmark computation and vector outline calculations take place locally on your device. We do not store, send, or analyze photographic images on remote servers.'
  }
];

export const VENUE_PRESETS: Record<string, OccasionOption[]> = {
  'nobu malibu': [
    {
      id: 'nobu-1',
      title: 'Option 01: Elevated Coastal',
      priceEstimate: '$$$',
      description: 'A relaxed yet architectural composition featuring fluid linen drapes, open-mesh knit styling, and low-profile footwear matching coastal horizons.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3N3YuWaL_7VcVX4Eq6lp0X3ss32dxGvX11XJcI9ZvNQ3HgBXfakHIPWoo5EIciGQe_8g4D7L3qt8vCBAxE--zNBsofg4AB-su6diiYHQH-SGKeNVxeYVNyAw1x7tfr73a1KgV3uYKrII8FpMyaSz_fVeP4XjNOhMJNEl_l0QtnlgvwgFUDbsHX8bnqvN5n8sPeJhh8PHUBL37XXSInAIzz9zskZ8tIRnfCkx8jw6U5p66Qdj5rIiLEbIOyT4UK78kwnxVWVJi4TYP',
      vibeScore: '94% Vibe Match',
      compatibilityReason: 'Resonates with beachfront light values and minimal modern lines of seaside modern structures.',
      features: ['Fluid linen tailoring', 'Ocean breeze utility', 'Minimalist neutral shades']
    },
    {
      id: 'nobu-2',
      title: 'Option 02: Twilight Silk',
      priceEstimate: '$$$$',
      description: 'A dark-valued ensemble anchored by a backless heavy silk midi dress, structural outer layers, and sharp angular jewelry for candlelit dinner settings.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-L9bhrwXr3MyZqAs0JLycBgFpAQMy4X_w2cz0bOs1wqgfLxms-Y32wsSf1FTNttLLy2MLBk5MnJSm9JRGf9MXEMN06lQMYJA8vyOFkciRY5bmu9YqUp1sLlyrcL2KlRWk9o_7KgGYwMh0EnPWyRt37ZxHLSmAxWh0VsVm8pspa3fYfuw8DfmF8P49sSMiPt4QIDWcRIxe5xEIJoqvLjkUJQyK1soQFTo7q4Hwr8fCxBa8iGGLHgcf2J_4mz4LwpPxptHeCJDhSOi',
      vibeScore: '98% Vibe Match',
      compatibilityReason: 'Deep evening values that synchronize with warm candlelight and low-key atmospheric interiors.',
      features: ['Heavy mulberry silk', 'Backless contour drape', 'Sculptured brass collar']
    },
    {
      id: 'nobu-3',
      title: 'Option 03: Architectural Restraint',
      priceEstimate: '$$$$$',
      description: 'A sharp-shouldered avant-garde wool crepe tailoring composition that mirrors brutalist concrete and mid-century modern lines with structured volumes.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjLKsWfJi6PEZo1P0yE2cY84ICwFN3dANn24MgDJvWH5mM6RkPrjbz9-RYRNPJ1grP0QDpuCRTUbZsN8MA_mgn_lWBYGRu6jbkuVlSo16uqGLYyU4IQIhuZPOf6YIu_KgC9GaI3dXDllI3F3YLravRxEscF19HwPnXKS3vG7uVs7c89Ns2lBPyllX7oUvkxkgFwVnMnpafV04o7i9FJlyNKm2FTU2gOuTRBWl8IuS_1EBD6jOL0PGDGqfP_8OZKpA3X7XtqoLsl58u',
      vibeScore: '96% Vibe Match',
      compatibilityReason: 'Matches mid-century modern architectures and raw textured stone surfaces.',
      features: ['Sharp-shoulder wool crepe', 'Asymmetrical panel drape', 'Matte concrete finish buttons']
    }
  ],
  'generic': [
    {
      id: 'gen-1',
      title: 'Option 01: Elevated Coastal',
      priceEstimate: '$$$',
      description: 'A relaxed yet architectural composition featuring fluid linen drapes, open-mesh knit styling, and low-profile footwear matching coastal horizons.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3N3YuWaL_7VcVX4Eq6lp0X3ss32dxGvX11XJcI9ZvNQ3HgBXfakHIPWoo5EIciGQe_8g4D7L3qt8vCBAxE--zNBsofg4AB-su6diiYHQH-SGKeNVxeYVNyAw1x7tfr73a1KgV3uYKrII8FpMyaSz_fVeP4XjNOhMJNEl_l0QtnlgvwgFUDbsHX8bnqvN5n8sPeJhh8PHUBL37XXSInAIzz9zskZ8tIRnfCkx8jw6U5p66Qdj5rIiLEbIOyT4UK78kwnxVWVJi4TYP',
      vibeScore: '92% Vibe Match',
      compatibilityReason: 'Resonates with local environmental factors, ambient lighting, and minimalist clean geometry.',
      features: ['Fluid linen tailoring', 'Environment utility', 'Minimalist neutral shades']
    },
    {
      id: 'gen-2',
      title: 'Option 02: Twilight Silk',
      priceEstimate: '$$$$',
      description: 'A dark-valued ensemble anchored by a backless heavy silk midi dress, structural outer layers, and sharp angular jewelry for candlelit dinner settings.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3-L9bhrwXr3MyZqAs0JLycBgFpAQMy4X_w2cz0bOs1wqgfLxms-Y32wsSf1FTNttLLy2MLBk5MnJSm9JRGf9MXEMN06lQMYJA8vyOFkciRY5bmu9YqUp1sLlyrcL2KlRWk9o_7KgGYwMh0EnPWyRt37ZxHLSmAxWh0VsVm8pspa3fYfuw8DfmF8P49sSMiPt4QIDWcRIxe5xEIJoqvLjkUJQyK1soQFTo7q4Hwr8fCxBa8iGGLHgcf2J_4mz4LwpPxptHeCJDhSOi',
      vibeScore: '95% Vibe Match',
      compatibilityReason: 'Rich twilight shades matching candlelit dinners, cozy private rooms, or upscale lounge ambiances.',
      features: ['Heavy mulberry silk', 'Backless contour drape', 'Sculptured brass collar']
    },
    {
      id: 'gen-3',
      title: 'Option 03: Architectural Restraint',
      priceEstimate: '$$$$$',
      description: 'A sharp-shouldered avant-garde wool crepe tailoring composition that mirrors brutalist concrete and mid-century modern lines with structured volumes.',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjLKsWfJi6PEZo1P0yE2cY84ICwFN3dANn24MgDJvWH5mM6RkPrjbz9-RYRNPJ1grP0QDpuCRTUbZsN8MA_mgn_lWBYGRu6jbkuVlSo16uqGLYyU4IQIhuZPOf6YIu_KgC9GaI3dXDllI3F3YLravRxEscF19HwPnXKS3vG7uVs7c89Ns2lBPyllX7oUvkxkgFwVnMnpafV04o7i9FJlyNKm2FTU2gOuTRBWl8IuS_1EBD6jOL0PGDGqfP_8OZKpA3X7XtqoLsl58u',
      vibeScore: '94% Vibe Match',
      compatibilityReason: 'Creates structured, powerful presence tailored for modern architectural venues and high-concept events.',
      features: ['Sharp-shoulder wool crepe', 'Asymmetrical panel drape', 'Matte concrete finish buttons']
    }
  ]
};
