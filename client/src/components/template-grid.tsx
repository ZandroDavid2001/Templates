import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, Eye, ArrowRight, Copy, Check, Grid3X3, Image as ImageIcon } from "lucide-react";
import { useEffect, useState, useRef } from "react";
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
  const [viewMode, setViewMode] = useState<'cells' | 'overlay'>('cells');
  const tableRef = useRef<HTMLTableElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (uploadedFile) {
      const url = URL.createObjectURL(uploadedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [uploadedFile]);

  const handleCopy = async () => {
    if (!tableRef.current) return;

    try {
      // Create a range and selection to select the table
      const range = document.createRange();
      range.selectNode(tableRef.current);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
        
        // Execute copy command
        document.execCommand('copy');
        selection.removeAllRanges();
        
        setIsCopied(true);
        toast({
          title: "Success!",
          description: "Table data copied. You can now paste directly into Excel.",
          className: "bg-green-50 border-green-200 text-green-900",
        });
        
        setTimeout(() => setIsCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy:', err);
      toast({
        title: "Error",
        description: "Failed to copy to clipboard. Please try manually selecting the table.",
        variant: "destructive",
      });
    }
  };

  // Mock extracted data to simulate "Conversion"
  // In a real app, this would come from the OCR backend
  const mockData = [
    ["MEETING AGENDA", "", "", "", ""],
    ["Sunday, 28 August 2088", "", "", "", ""],
    ["09:00 - 10:00", "Breakfast", "", "", ""],
    ["10:20 - 11:20", "Meet with clients", "", "", ""],
    ["", "", "", "", ""],
    ["Please enter the date and week here.", "", "", "", ""],
    ["Please add a time period", "Please add the schedule content", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["Please enter the date and week here.", "", "", "", ""],
    ["Please add a time period", "Please add the schedule content", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold font-display text-gray-900">Conversion Complete</h2>
        <p className="text-gray-500">Your image has been converted into editable cells.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-7xl mx-auto">
        {/* Original Upload */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <h3 className="text-lg font-medium text-gray-500 mb-4 text-center">Original Image</h3>
          <Card className="overflow-hidden border-dashed border-2 border-gray-300 bg-gray-50 flex-grow flex items-center justify-center relative group min-h-[500px]">
            {previewUrl ? (
              <img 
                src={previewUrl} 
                alt="Uploaded file"
                className="max-w-full max-h-[600px] w-auto h-auto object-contain p-4"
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
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-lg font-medium text-primary text-center">Editable Excel/WPS Layout</h3>
            <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('cells')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${viewMode === 'cells' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <Grid3X3 className="w-3 h-3 inline-block mr-1" /> Cells
              </button>
              <button 
                onClick={() => setViewMode('overlay')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${viewMode === 'overlay' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-900'}`}
              >
                <ImageIcon className="w-3 h-3 inline-block mr-1" /> Overlay
              </button>
            </div>
          </div>
          
          <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-green-200 bg-white ring-1 ring-green-100 flex-grow flex flex-col h-full">
            
            {/* Excel UI Wrapper */}
            <div className="relative flex-grow bg-white overflow-hidden flex flex-col border-b border-gray-200 min-h-[500px]">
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
                 <div className="w-px h-4 bg-gray-300" />
                 <span className="text-xs text-gray-600 font-bold">B</span>
                 <span className="text-xs text-gray-600 italic">I</span>
              </div>
              {/* Formula Bar */}
              <div className="h-8 bg-white border-b border-gray-300 flex items-center px-2 gap-2 text-sm text-gray-500 shrink-0">
                <span className="font-serif italic">fx</span>
                <div className="flex-grow h-5 border border-gray-200 bg-gray-50 rounded-sm px-2 flex items-center text-xs text-gray-800">
                  =MEETING AGENDA
                </div>
              </div>

              {/* The Spreadsheet Grid Area */}
              <div className="flex-grow relative overflow-auto bg-gray-100">
                 {/* Column Headers */}
                 <div className="flex sticky top-0 z-20 h-6 bg-[#f3f2f1] border-b border-gray-300 shadow-sm min-w-max">
                    <div className="w-10 bg-[#f3f2f1] border-r border-gray-300"></div> {/* Corner */}
                    {['A','B','C','D','E'].map((col) => (
                      <div key={col} className="w-48 border-r border-gray-300 flex items-center justify-center text-xs text-gray-600 font-semibold">
                        {col}
                      </div>
                    ))}
                 </div>
                 
                 <div className="flex min-w-max relative">
                   {/* Row Headers */}
                   <div className="sticky left-0 z-10 w-10 bg-[#f3f2f1] border-r border-gray-300 min-h-full flex flex-col">
                      {mockData.map((_, i) => (
                        <div key={i} className="h-8 border-b border-gray-300 flex items-center justify-center text-xs text-gray-600 font-semibold bg-[#f3f2f1]">
                          {i + 1}
                        </div>
                      ))}
                   </div>

                   {/* THE REAL DATA TABLE (Editable & Copyable) */}
                   <div className="bg-white relative">
                      {viewMode === 'overlay' && previewUrl && (
                         <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                           <img src={previewUrl} className="w-full h-full object-cover" />
                         </div>
                      )}
                      
                      <table ref={tableRef} className="border-collapse w-full table-fixed">
                        <tbody>
                          {mockData.map((row, rowIndex) => (
                            <tr key={rowIndex} className="h-8">
                              {row.map((cell, cellIndex) => (
                                <td 
                                  key={cellIndex} 
                                  className={`w-48 border border-gray-200 text-sm px-2 py-1 outline-none focus:ring-2 focus:ring-green-500 focus:z-10 cursor-text
                                    ${cellIndex === 0 && rowIndex === 0 ? "font-bold text-lg" : ""}
                                    ${rowIndex === 1 ? "bg-slate-700 text-white" : ""}
                                    ${rowIndex === 5 || rowIndex === 10 ? "bg-slate-700 text-white font-bold" : ""}
                                  `}
                                  contentEditable
                                  suppressContentEditableWarning
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                   </div>
                 </div>
              </div>

               <div className="absolute bottom-4 right-4 bg-white shadow-lg border border-gray-200 rounded-lg p-3 flex gap-3 z-30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-medium text-gray-700">AI Detection Active</span>
                  </div>
               </div>
            </div>
            
            <div className="p-6 bg-white border-t shrink-0">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">Ready for Export</h4>
                  <p className="text-sm text-gray-500">Data has been converted to table cells.</p>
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
                    Copied! Switch to Excel and Paste (Ctrl+V)
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Table to Clipboard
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
