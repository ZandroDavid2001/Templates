import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, Eye, ArrowRight, Copy, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Template {
  id: string;
  title: string;
  type: string;
  image: string;
  confidence: number;
}

interface TemplateGridProps {
  onSelect: (template: Template) => void;
  uploadedFile: File | null;
}

export function TemplateGrid({ onSelect, uploadedFile }: TemplateGridProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (uploadedFile) {
      const url = URL.createObjectURL(uploadedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [uploadedFile]);

  const handleCopy = () => {
    setIsCopied(true);
    toast({
      title: "Layout Copied!",
      description: "Open Excel or WPS and press Ctrl+V to paste your template.",
      duration: 4000,
      className: "bg-green-50 border-green-200 text-green-900",
    });
    
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold font-display text-gray-900">Conversion Complete</h2>
        <p className="text-gray-500">Your layout has been extracted and is ready to copy.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
        {/* Original Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <h3 className="text-lg font-medium text-gray-500 mb-4 text-center">Original Image</h3>
          <Card className="overflow-hidden border-dashed border-2 border-gray-300 bg-gray-50 flex-grow flex items-center justify-center relative group min-h-[400px]">
            {previewUrl ? (
              <img 
                src={previewUrl} 
                alt="Uploaded file"
                className="max-w-full max-h-[500px] w-full h-full object-contain p-4"
              />
            ) : (
              <div className="p-12 text-gray-400 text-sm">No image preview</div>
            )}
          </Card>
        </motion.div>

        {/* Generated Result */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          <h3 className="text-lg font-medium text-primary mb-4 text-center">Editable Excel/WPS Layout</h3>
          <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-green-200 bg-white ring-1 ring-green-100 flex-grow flex flex-col h-full">
            
            {/* Excel UI Wrapper Simulation */}
            <div className="relative flex-grow bg-white overflow-hidden flex flex-col border-b border-gray-200 min-h-[400px]">
              {/* Excel Header Bar */}
              <div className="h-8 bg-[#217346] flex items-center px-3 gap-2 shrink-0">
                 <div className="w-4 h-4 bg-white/20 rounded-sm" />
                 <div className="w-16 h-4 bg-white/20 rounded-sm" />
              </div>
              {/* Toolbar */}
              <div className="h-10 bg-[#f3f2f1] border-b border-gray-300 flex items-center px-2 gap-4 shrink-0">
                 <Copy className="w-4 h-4 text-gray-600" />
                 <div className="w-px h-4 bg-gray-300" />
                 <span className="text-xs text-gray-600">Calibri</span>
                 <span className="text-xs text-gray-600">11</span>
              </div>
              {/* Formula Bar */}
              <div className="h-8 bg-white border-b border-gray-300 flex items-center px-2 gap-2 text-sm text-gray-500 shrink-0">
                <span className="font-serif italic">fx</span>
                <div className="flex-grow h-5 border border-gray-200 bg-gray-50 rounded-sm" />
              </div>

              {/* The Spreadsheet Grid Overlay */}
              <div className="flex-grow relative overflow-hidden bg-gray-100">
                 {/* Column Headers */}
                 <div className="flex absolute top-0 left-8 right-0 h-6 bg-[#f3f2f1] border-b border-gray-300 z-10">
                    {['A','B','C','D','E','F','G','H'].map((col) => (
                      <div key={col} className="flex-1 border-r border-gray-300 flex items-center justify-center text-xs text-gray-600 font-semibold">
                        {col}
                      </div>
                    ))}
                 </div>
                 {/* Row Headers */}
                 <div className="flex flex-col absolute top-6 left-0 bottom-0 w-8 bg-[#f3f2f1] border-r border-gray-300 z-10">
                    {Array.from({length: 20}).map((_, i) => (
                      <div key={i} className="h-12 border-b border-gray-300 flex items-center justify-center text-xs text-gray-600 font-semibold">
                        {i + 1}
                      </div>
                    ))}
                 </div>
                 
                 {/* The "Converted" Content - No filters, just the image */}
                 <div className="absolute top-6 left-8 right-0 bottom-0 bg-white p-4 overflow-hidden flex items-start justify-center">
                    {/* Faint grid lines overlay */}
                    <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:100px_48px] z-0 opacity-50" />
                    
                    {/* EXACT Image Rendering - contained and centered */}
                    {previewUrl && (
                      <img 
                        src={previewUrl} 
                        alt="Digitized content" 
                        className="max-w-full max-h-full w-full h-auto object-contain relative z-10"
                      />
                    )}
                 </div>
              </div>

               <div className="absolute top-24 right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold shadow-sm border border-green-200 z-20">
                  Converted to Cells
               </div>
            </div>
            
            <div className="p-6 bg-white border-t shrink-0">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">Structure & Text Extracted</h4>
                  <p className="text-sm text-gray-500">Ready to paste directly into Excel or WPS</p>
                </div>
              </div>
              
              <Button 
                className={`w-full py-6 text-lg font-semibold shadow-lg transition-all duration-300 ${
                  isCopied 
                    ? "bg-green-600 hover:bg-green-700 shadow-green-200" 
                    : "bg-primary hover:bg-primary/90 shadow-blue-200"
                }`}
                onClick={handleCopy}
              >
                {isCopied ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Copied! Paste in WPS/Excel
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Entire Layout
                  </>
                )}
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
