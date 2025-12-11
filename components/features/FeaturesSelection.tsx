import { FeatureItem } from "./FeatureItem";
import { featuresData } from "./features-data";

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-white"
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
          Powerful Features. Simple Interface.
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A system designed to simplify every administrative task, backed by robust technology.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {featuresData.map((feature, index) => (
          <FeatureItem key={index} {...feature} />
        ))}
      </div>
    </section>
  );
}
