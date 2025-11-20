import { useState } from "react";
import { Hero } from "@/components/hero";
import { FileUpload } from "@/components/file-upload";
import { ProcessingState } from "@/components/processing-state";
import { TemplateGrid } from "@/components/template-grid";
import { PreviewModal } from "@/components/preview-modal";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [step, setStep] = useState<'landing' | 'upload' | 'processing' | 'results'>('landing');
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    // Automatically move to processing after upload
    setStep('processing');
    
    // Simulate processing time
    setTimeout(() => {
      setStep('results');
    }, 3500);
  };

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  };

  const reset = () => {
    setStep('upload');
    setSelectedTemplate(null);
    setUploadedFile(null);
  };

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/10 selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => setStep('landing')}>
              <div className="h-8 w-8 bg-primary rounded-lg mr-3 flex items-center justify-center">
                <span className="text-white font-bold text-xl">X</span>
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-gray-900">XcelERATE</span>
            </div>
            
            {step !== 'landing' && (
              <Button variant="ghost" size="sm" onClick={reset} className="text-gray-500">
                Start Over
              </Button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-[calc(100vh-5rem)] flex flex-col">
        <AnimatePresence mode="wait">
          {step === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Hero onStart={() => setStep('upload')} />
            </motion.div>
          )}

          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center py-12"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-display text-gray-900 mb-4">Upload your Example</h2>
                <p className="text-gray-500 max-w-lg mx-auto">
                  Upload a screenshot, photo, or existing PDF of the template you want to recreate.
                </p>
              </div>
              <FileUpload onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex items-center justify-center"
            >
              <ProcessingState />
            </motion.div>
          )}

          {step === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-8"
            >
              <div className="mb-8">
                <Button 
                  variant="ghost" 
                  className="pl-0 hover:pl-2 transition-all text-gray-500"
                  onClick={() => setStep('upload')}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Upload different image
                </Button>
              </div>
              <TemplateGrid 
                onSelect={handleTemplateSelect} 
                uploadedFile={uploadedFile} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <PreviewModal 
        template={selectedTemplate} 
        open={isPreviewOpen} 
        onOpenChange={setIsPreviewOpen} 
      />
    </div>
  );
}
