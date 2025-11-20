import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export function ProcessingState() {
  return (
    <div className="w-full max-w-md mx-auto text-center py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-8"
      >
        <div className="relative inline-flex">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
          <div className="relative bg-white p-6 rounded-2xl shadow-lg ring-1 ring-gray-100">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-900">Analyzing Image Structure...</h3>
          <p className="text-gray-500">Our AI is detecting tables, headers, and data types.</p>
        </div>

        <div className="space-y-3 pt-4">
          {["Scanning layout geometry...", "Identifying text and numbers...", "Building Excel formulas...", "Finalizing template..."].map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.8, duration: 0.5 }}
              className="flex items-center gap-3 text-sm text-gray-600 justify-center"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {text}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
