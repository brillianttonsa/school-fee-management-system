import { steps } from "./steps-data";
import { StepCard } from "./StepCard";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-gray-50 py-20 sm:py-24 border-b border-t">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
          The Simple 4-Step Workflow
        </h2>
        <p className="text-xl mb-16 max-w-2xl mx-auto">
          Get up and running instantly. Our process is designed for maximum efficiency.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              color={step.color}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
