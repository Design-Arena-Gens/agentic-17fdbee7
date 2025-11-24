import styles from "./page.module.css";

type Pillar = {
  title: string;
  objective: string;
  actions: string[];
};

const pillars: Pillar[] = [
  {
    title: "Niche Intelligence",
    objective:
      "Build an evergreen catalog by validating underserved audiences and rising trends before committing designs.",
    actions: [
      "Mine Amazon, Google Trends, and niche subreddits weekly; note seasonal spikes and buyer language.",
      "Track Merch Hunter or Merch Informer data to confirm consistent search volume with low competition tiers.",
      "Document customer avatars (interest, age, tone) to tailor design voice and copywriting.",
    ],
  },
  {
    title: "Design Pipeline",
    objective:
      "Ship high-quality art fast by standardizing canvases, fonts, and color palettes for each niche.",
    actions: [
      "Create reusable templates in Figma or Affinity with export presets for Amazon's print specs.",
      "Batch design in themed drops (5-10 related shirts) to test multiple hooks simultaneously.",
      "Mix evergreen text-based graphics with seasonal illustration collabs to keep catalog fresh.",
    ],
  },
  {
    title: "Listing Optimization",
    objective:
      "Maximize organic visibility with keyword-rich, human-friendly titles, bullets, and descriptions.",
    actions: [
      "Reverse ASIN existing bestsellers to harvest long-tail keywords; weave them naturally into copy.",
      "Use structured bullets: primary benefit, emotional hook, gifting context, care instructions, sizing.",
      "A/B test price points within tier limits; anchor new designs near proven performers in same niche.",
    ],
  },
  {
    title: "Launch & Promotion",
    objective:
      "Jump-start conversions in first 14 days to signal Amazon's algorithm and secure ranking momentum.",
    actions: [
      "Schedule launches around peak demand dates; warm audiences with teaser posts and email micro-lists.",
      "Run low-budget Sponsored Product campaigns targeting keywords and competitors with weak reviews.",
      "Share lifestyle mockups on Pinterest, TikTok, and niche Facebook groups linking directly to listings.",
    ],
  },
  {
    title: "Operations & Measurement",
    objective:
      "Stay within tier limits while scaling winners and retiring underperformers quickly.",
    actions: [
      "Monitor daily to hit 2%+ conversion rate; archive designs <1 sale after 60 days to free slots.",
      "Automate reporting with Airtable/Notion dashboards pulling asin, BSR, royalties, and ad spend.",
      "Reinvest royalties into higher tier unlocks via volume surges (limited-time discounts or bundles).",
    ],
  },
  {
    title: "Brand Flywheel",
    objective:
      "Turn single-purchase shoppers into loyal fans who market the catalog organically.",
    actions: [
      "Add QR code inserts (where allowed) pointing to opt-in landing pages for style drops and giveaways.",
      "Collect UGC; incentivize photo reviews with social contests and feature them in future listings.",
      "Launch complementary merch (hoodies, popsockets, tote bags) once core designs prove demand.",
    ],
  },
];

const roadmap = [
  {
    phase: "Foundation Week 1",
    focus:
      "Pick two profitable niches, design 10 shirts, publish Tier 10 catalog with keyword-ready listings.",
  },
  {
    phase: "Momentum Weeks 2-5",
    focus:
      "Drive initial reviews via organic outreach and ads, expand to 25-30 designs, prune slow movers.",
  },
  {
    phase: "Scale Weeks 6-12",
    focus:
      "Unlock next tier, reinvest royalties into ads, replicate best sellers with variations and bundles.",
  },
  {
    phase: "Flywheel Month 4+",
    focus:
      "Launch micro-brand site, build email list, automate analytics, prepare seasonal collections ahead of trends.",
  },
];

const kpis = [
  {
    label: "Click-through Rate",
    target: ">= 0.40",
    detail: "Monitor with Ads dashboard; low CTR signals new thumbnail or keyword tests.",
  },
  {
    label: "Conversion Rate",
    target: ">= 2%",
    detail: "Blend price, reviews, and sizing clarity to hit Amazon's relevancy thresholds.",
  },
  {
    label: "Royalty Per Sale",
    target: "$5-$7",
    detail: "Price above impulse range while staying competitive; adjust for ad spend.",
  },
  {
    label: "Design Retirement",
    target: "<60 days",
    detail: "Remove listings without traction to keep catalog lean and tier-ready.",
  },
];

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.hero}>
        <span className={styles.badge}>Merch by Amazon Playbook</span>
        <h1>Build a High-Volume T-Shirt Brand on Amazon</h1>
        <p>
          Execute this end-to-end strategy to research profitable niches, ship standout designs, and scale
          sales with data-backed marketing routines.
        </p>
      </header>

      <section className={styles.gridSection}>
        {pillars.map((pillar) => (
          <article key={pillar.title} className={styles.card}>
            <h2>{pillar.title}</h2>
            <p className={styles.objective}>{pillar.objective}</p>
            <ul>
              {pillar.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className={styles.roadmap}>
        <h2>90-Day Execution Roadmap</h2>
        <div className={styles.timeline}>
          {roadmap.map((step) => (
            <div key={step.phase} className={styles.timelineCard}>
              <h3>{step.phase}</h3>
              <p>{step.focus}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.metrics}>
        <h2>Key Metrics to Track Weekly</h2>
        <div className={styles.metricGrid}>
          {kpis.map((kpi) => (
            <div key={kpi.label} className={styles.metricCard}>
              <h3>{kpi.label}</h3>
              <span>{kpi.target}</span>
              <p>{kpi.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          Stay disciplined: analyze data weekly, retire underperformers, double down on designs with
          velocity, and your catalog will climb tiers fast.
        </p>
      </footer>
    </main>
  );
}
