import PageContainer from "../components/PageContainer";

const features = [
  {
    icon: "activity",
    title: "Regional monitoring",
    description:
      "Monitor flood-risk levels across different regions and understand changing conditions.",
  },
  {
    icon: "map-pin",
    title: "Flood risk assessment",
    description:
      "View estimated flood probability along with rainfall, river-level and elevation factors.",
  },
  {
    icon: "chart",
    title: "Trend analysis",
    description:
      "Explore rainfall and river-level trends to understand how conditions change over time.",
  },
];

export default function About() {
  return (
    <PageContainer>
      {/* Introduction */}
      <section className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-high">
          About the project
        </p>

        <h1 className="text-3xl font-bold text-ink">About FloodWatch</h1>

        <p className="mt-4 max-w-3xl leading-7 text-ink/70">
          FloodWatch is a flood monitoring and risk prediction platform designed
          to make flood-related information easier to understand. It brings
          regional risk information, estimated flood probability and
          environmental factors together in one place.
        </p>
      </section>

      {/* Features */}
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-bold text-ink">
          What FloodWatch provides
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-ink/10 bg-white p-5"
            >
              <h3 className="font-semibold text-ink">{feature.title}</h3>

              <p className="mt-3 text-sm leading-6 text-ink/70">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Understanding risk */}
      <section className="mb-8 rounded-lg border border-ink/10 bg-white p-5 sm:p-6">
        <h2 className="text-xl font-bold text-ink">
          Understanding flood risk levels
        </h2>

        <p className="mt-2 text-sm leading-6 text-ink/70">
          FloodWatch categorizes estimated flood risk into four levels to make
          the information easier to interpret.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            {
              name: "Severe",
              color: "bg-severe",
              description: "Flooding is likely or may already be occurring.",
            },
            {
              name: "High",
              color: "bg-high",
              description: "Flooding is probable. Be prepared to act.",
            },
            {
              name: "Watch",
              color: "bg-watch",
              description: "Conditions could worsen. Stay informed.",
            },
            {
              name: "Low",
              color: "bg-low",
              description: "No significant flood risk is currently indicated.",
            },
          ].map((level) => (
            <div key={level.name} className="flex gap-3">
              <span
                className={`mt-1 h-3 w-3 shrink-0 rounded-full ${level.color}`}
              />
              <div>
                <h3 className="font-semibold text-ink">{level.name}</h3>
                <p className="mt-1 text-sm text-ink/70">{level.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Data and limitations */}
      <section className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <h2 className="text-lg font-bold text-ink">Data and methodology</h2>

          <p className="mt-3 text-sm leading-6 text-ink/70">
            Flood risk assessment considers factors such as rainfall, river
            levels and elevation. The actual prediction methodology and data
            sources depend on the model and backend implementation.
          </p>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <h2 className="text-lg font-bold text-ink">Limitations</h2>

          <p className="mt-3 text-sm leading-6 text-ink/70">
            Flood conditions can change rapidly. Estimates may not capture every
            local condition, and predictions should not be treated as
            guarantees.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="rounded-lg border border-severe/20 bg-severe/5 p-5">
        <h2 className="font-bold text-ink">Important safety information</h2>

        <p className="mt-2 text-sm leading-6 text-ink/80">
          FloodWatch is an informational tool and should not replace official
          weather alerts, flood warnings or emergency instructions. Always
          follow guidance from local authorities and emergency services.
        </p>
      </section>
    </PageContainer>
  );
}
