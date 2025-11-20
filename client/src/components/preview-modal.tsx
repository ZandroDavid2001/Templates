import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, FileSpreadsheet, Download, Share2, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface Template {
  id: string;
  title: string;
  image: string;
}

interface PreviewModalProps {
  template: Template | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PreviewModal({ template, open, onOpenChange }: PreviewModalProps) {
  const [isExporting, setIsExporting] = useState(false);
  const { toast } = useToast();

  if (!template) return null;

  const handleExport = (format: string) => {
    setIsExporting(true);
    
    // Simulate export delay
    setTimeout(() => {
      setIsExporting(false);
      onOpenChange(false);
      toast({
        title: "Export Successful!",
        description: `Your template has been exported to ${format} and is ready to use.`,
        className: "bg-green-50 border-green-200",
      });
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-gray-50/50 backdrop-blur-xl">
        <div className="flex flex-col h-[80vh]">
          {/* Header */}
          <div className="p-6 border-b bg-white">
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle className="text-xl font-display">{template.title}</DialogTitle>
                <DialogDescription>Preview and export your generated template</DialogDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Layout
                </Button>
              </div>
            </div>
          </div>

          {/* Preview Area - Mock Spreadsheet Interface */}
          <div className="flex-1 overflow-hidden bg-gray-100 relative flex flex-col">
            {/* Mock Toolbar */}
            <div className="bg-white border-b px-4 py-2 flex items-center gap-4 text-sm text-gray-600 shadow-sm z-10">
              <div className="flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded border border-green-200">
                <FileSpreadsheet className="w-4 h-4" />
                <span className="font-medium">Sheet1</span>
              </div>
              <div className="h-4 w-px bg-gray-300" />
              <span className="hover:bg-gray-50 px-2 py-1 rounded cursor-pointer">File</span>
              <span className="hover:bg-gray-50 px-2 py-1 rounded cursor-pointer">Home</span>
              <span className="hover:bg-gray-50 px-2 py-1 rounded cursor-pointer">Insert</span>
              <span className="hover:bg-gray-50 px-2 py-1 rounded cursor-pointer">Data</span>
            </div>

            {/* The "Spreadsheet" Canvas */}
            <div className="flex-1 overflow-auto p-8 flex justify-center bg-gray-200/50">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="bg-white shadow-2xl w-full max-w-3xl h-full rounded-sm overflow-hidden border border-gray-300 relative"
               >
                  {/* Overlay grid lines for effect */}
                  <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
                  
                  {/* The Template Image acting as the "Sheet Content" */}
                  <img 
                    src={template.image} 
                    alt="Template Preview" 
                    className="w-full h-auto opacity-90"
                  />
               </motion.div>
            </div>
          </div>

          {/* Footer / Actions */}
          <div className="p-6 border-t bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              Ready to edit? Export to your preferred software.
            </p>
            <div className="flex gap-3 w-full sm:w-auto">
              <Button 
                onClick={() => handleExport("WPS Office")}
                disabled={isExporting}
                className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700"
              >
                {isExporting ? (
                  <span className="flex items-center"><div className="animate-spin mr-2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> Exporting...</span>
                ) : (
                  <>Export to WPS</>
                )}
              </Button>
              <Button 
                onClick={() => handleExport("Microsoft Excel")}
                disabled={isExporting}
                className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700"
              >
                {isExporting ? (
                   <span className="flex items-center"><div className="animate-spin mr-2 w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> Exporting...</span>
                ) : (
                  <>Export to Excel</>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
