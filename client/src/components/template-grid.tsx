import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, Eye, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

// Use the new generic image
import genericSpreadsheetImg from "@assets/generated_images/generic_clean_spreadsheet_grid.png";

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

  useEffect(() => {
    if (uploadedFile) {
      const url = URL.createObjectURL(uploadedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [uploadedFile]);

  // We create a "Generated Result" based on the input
  const generatedTemplate: Template = {
    id: "generated-1",
    title: "Digitized Excel Template",
    type: "Converted Layout",
    image: genericSpreadsheetImg,
    confidence: 96
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold font-display text-gray-900">Conversion Complete</h2>
        <p className="text-gray-500">We've successfully digitized your image into an editable spreadsheet.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
        {/* Original Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="h-full flex flex-col">
            <h3 className="text-lg font-medium text-gray-500 mb-4 text-center">Original Image</h3>
            <Card className="overflow-hidden border-dashed border-2 border-gray-300 bg-gray-50 flex-grow flex items-center justify-center relative group">
              {previewUrl ? (
                <img 
                  src={previewUrl} 
                  alt="Uploaded file"
                  className="max-w-full max-h-[400px] object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="p-12 text-gray-400 text-sm">No image preview</div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300 pointer-events-none" />
            </Card>
          </div>
        </motion.div>

        {/* Arrow Indicator (Desktop only) */}
        <div className="hidden lg:flex flex-col justify-center items-center text-gray-300">
           <ArrowRight className="w-12 h-12 animate-pulse" />
        </div>

        {/* Generated Result */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="h-full flex flex-col">
            <h3 className="text-lg font-medium text-primary mb-4 text-center">Generated Template</h3>
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer border-green-200 bg-white ring-1 ring-green-100 flex-grow flex flex-col h-full">
              <div className="relative flex-grow bg-gray-50 overflow-hidden group">
                <img 
                  src={generatedTemplate.image} 
                  alt={generatedTemplate.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                 <div className="absolute top-3 right-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold shadow-sm border border-green-200">
                  Ready to Edit
                </div>
              </div>
              
              <div className="p-6 bg-white border-t">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900">{generatedTemplate.title}</h4>
                    <p className="text-sm text-gray-500">Fully formatted & formulas ready</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => onSelect(generatedTemplate)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button 
                    className="flex-1 bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20"
                    onClick={() => onSelect(generatedTemplate)}
                  >
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
