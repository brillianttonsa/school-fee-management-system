import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
        <GraduationCap className="w-16 h-16 mb-6 text-yellow-400" />

        {/* Headings */}
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
          School Management <br /> Made Simple
        </h1>
        <p className="max-w-2xl text-lg sm:text-xl mb-8">
          Streamline student registration, fee management, and financial tracking with our
          comprehensive school management system.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/signin">
                <Button variant="default" size="lg">
                    Accountant Login
                </Button>
            </Link>
            <Link href="/signin">
                <Button variant="secondary" size="lg">
                    Student / Parent Login
                </Button>
            </Link>
          
        </div>
      </div>
    </section>
  );
}
