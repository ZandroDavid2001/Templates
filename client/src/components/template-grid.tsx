import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileSpreadsheet, Eye } from "lucide-react";

// Dummy data for templates
import invoiceImg from "@assets/generated_images/clean_invoice_spreadsheet_template.png";
import inventoryImg from "@assets/generated_images/inventory_dashboard_spreadsheet.png";
import ganttImg from "@assets/generated_images/project_gantt_chart_spreadsheet.png";

interface Template {
  id: string;
  title: string;
  type: string;
  image: string;
  confidence: number;
}

const TEMPLATES: Template[] = [
  {
    id: "1",
    title: "Detected Invoice Layout",
    type: "Financial",
    image: invoiceImg,
    confidence: 98
  },
  {
    id: "2",
    title: "Inventory Dashboard Variation",
    type: "Management",
    image: inventoryImg,
    confidence: 85
  },
  {
    id: "3",
    title: "Project Timeline Variation",
    type: "Planning",
    image: ganttImg,
    confidence: 72
  }
];

interface TemplateGridProps {
  onSelect: (template: Template) => void;
}

export function TemplateGrid({ onSelect }: TemplateGridProps) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold font-display text-gray-900">Generated Templates</h2>
        <p className="text-gray-500">Based on your upload, we generated 3 editable versions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer border-gray-200 bg-white h-full flex flex-col">
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <img 
                  src={template.image} 
                  alt={template.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-medium text-green-600 shadow-sm">
                  {template.confidence}% Match
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-4 flex-grow">
                  <h3 className="font-semibold text-lg text-gray-900">{template.title}</h3>
                  <p className="text-sm text-gray-500">{template.type} Template</p>
                </div>
                
                <div className="flex gap-2 mt-auto">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => onSelect(template)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button 
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => onSelect(template)}
                  >
                    <FileSpreadsheet className="w-4 h-4 mr-2" />
                    Use
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
