import { motion } from "framer-motion";
import { ArrowRight, Sparkles, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-primary ring-1 ring-inset ring-primary/20 bg-primary/5 mb-6">
              <Sparkles className="mr-2 h-4 w-4" />
              AI-Powered Template Generation
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl font-display">
              Turn Images into <br />
              <span className="text-primary">Excel & WPS Templates</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Upload a screenshot, photo, or sketch. Our AI instantly converts it into a fully functional, formatted spreadsheet template ready for Excel, WPS, or Google Sheets.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button 
                size="lg" 
                onClick={onStart}
                className="rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-primary/25 transition-all"
              >
                Start Generating
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <a href="#" className="text-sm font-semibold leading-6 text-gray-900 flex items-center hover:text-primary transition-colors">
                View examples <span aria-hidden="true" className="ml-1">→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 -left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    </div>
  );
}
