import { Button } from "@/components/ui/button"

export default function CTA(){
    return (
        <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-700">
          Sign in now and take control of your school management.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="default" size="lg">
            Accountant Login
          </Button>
          <Button variant="secondary" size="lg">
            Student / Parent Login
          </Button>
        </div>
      </section>
    )
}