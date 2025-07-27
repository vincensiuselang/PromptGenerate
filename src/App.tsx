import React, { useState, useRef } from 'react';
import { Download, Copy, FileText, Zap, Brain, Code, BookOpen, Briefcase, GraduationCap, Settings, Plus, CheckCircle, Upload, File, X, Package, Palette, Eye, Archive } from 'lucide-react';

interface Prompt {
  id: string;
  category: string;
  title: string;
  content: string;
  createdAt: Date;
  sourceFile?: string;
  style: string;
  bundleId?: string;
}

interface PromptTemplate {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  template: string;
  color: string;
}

interface UploadedFile {
  name: string;
  content: string;
  type: string;
}

interface StyleOption {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  modifier: string;
  color: string;
}

interface BundlePreset {
  id: string;
  name: string;
  description: string;
  templates: string[];
  icon: React.ReactNode;
  color: string;
}

const styleOptions: StyleOption[] = [
  {
    id: 'formal',
    name: 'Formal',
    icon: <BookOpen className="w-5 h-5" />,
    description: 'Bahasa formal, profesional, cocok untuk akademik',
    modifier: '\n\n[STYLE: Gunakan bahasa formal dan profesional. Struktur kalimat baku, istilah teknis yang tepat, dan tone akademik.]',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'smart-casual',
    name: 'Santai Cerdas',
    icon: <Brain className="w-5 h-5" />,
    description: 'Santai tapi tetap cerdas, mudah dipahami',
    modifier: '\n\n[STYLE: Gunakan bahasa santai tapi tetap cerdas. Jelaskan dengan analogi sederhana, tone friendly namun informatif.]',
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'campus',
    name: 'Anak Kampus',
    icon: <GraduationCap className="w-5 h-5" />,
    description: 'Gaya bahasa mahasiswa, relatable dan praktis',
    modifier: '\n\n[STYLE: Gunakan bahasa anak kampus yang relatable. Kasih tips praktis, contoh real, dan bahasa yang gampang dimengerti mahasiswa.]',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'ai-assistant',
    name: 'AI Assistant',
    icon: <Zap className="w-5 h-5" />,
    description: 'Gaya AI modern, step-by-step, sangat detail',
    modifier: '\n\n[STYLE: Gunakan gaya AI assistant modern. Berikan langkah-langkah detail, bullet points, dan struktur yang sangat jelas dan sistematis.]',
    color: 'from-orange-500 to-orange-600'
  }
];

const bundlePresets: BundlePreset[] = [
  {
    id: 'complete-pack',
    name: 'Complete Pack',
    description: 'Paket lengkap: Penjelasan + Coding + Optimisasi',
    templates: ['explanation', 'coding', 'optimization'],
    icon: <Package className="w-6 h-6" />,
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    id: 'academic-bundle',
    name: 'Academic Bundle',
    description: 'Khusus akademik: Tugas Akhir + Laporan + Penjelasan',
    templates: ['final-project', 'report', 'explanation'],
    icon: <GraduationCap className="w-6 h-6" />,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'business-suite',
    name: 'Business Suite',
    description: 'Paket bisnis: Proposal + Content + Automation',
    templates: ['business', 'creative', 'automation'],
    icon: <Briefcase className="w-6 h-6" />,
    color: 'from-teal-500 to-teal-600'
  },
  {
    id: 'developer-kit',
    name: 'Developer Kit',
    description: 'Khusus developer: Coding + Debug + Automation',
    templates: ['coding', 'optimization', 'automation'],
    icon: <Code className="w-6 h-6" />,
    color: 'from-green-500 to-green-600'
  }
];

const promptTemplates: PromptTemplate[] = [
  {
    id: 'explanation',
    name: 'Penjelasan Output',
    icon: <BookOpen className="w-6 h-6" />,
    description: 'Generate prompts untuk menjelaskan hasil/output program',
    template: `Buatkan penjelasan singkat dan jelas tentang program berikut:

{FILE_CONTENT}

Penjelasan harus meliputi:
1. Tujuan utama program
2. Fungsi setiap bagian kode
3. Alur eksekusi program
4. Input dan output yang diharapkan
5. Cara kerja algoritma (jika ada)

Gunakan bahasa yang mudah dipahami dan berikan contoh jika diperlukan.`,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'coding',
    name: 'Prompt Coding',
    icon: <Code className="w-6 h-6" />,
    description: 'Template untuk tugas programming dan development',
    template: `Buatkan kode program dengan spesifikasi berikut:

{FILE_CONTENT}

Bahasa: [BAHASA PROGRAMMING]
Tujuan: Optimisasi dan perbaikan kode

Requirements:
1. Debug dan identifikasi error
2. Optimisasi performance
3. Code refactoring
4. Best practices implementation

Fitur yang dibutuhkan:
- Error handling yang proper
- Code documentation
- Testing scenarios
- Performance optimization

Sertakan:
- Komentar pada kode
- Error handling
- Testing/contoh penggunaan
- Dokumentasi singkat`,
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'final-project',
    name: 'Tugas Akhir',
    icon: <GraduationCap className="w-6 h-6" />,
    description: 'Template untuk tugas akhir, skripsi, dan project besar',
    template: `Bantu saya menyelesaikan Tugas Akhir dengan topik:
"[JUDUL TUGAS AKHIR]"
{FILE_CONTENT}


Detail proyek:
- Bidang: [BIDANG STUDI]
- Metodologi: [METODOLOGI YANG DIGUNAKAN]
- Dataset/Objek: [DESKRIPSI DATA/OBJEK]
- Tools: [TOOLS/SOFTWARE YANG DIGUNAKAN]

Yang dibutuhkan:
1. Outline lengkap struktur laporan
2. Metodologi penelitian yang tepat
3. Implementasi teknis (jika ada coding)
4. Analisis hasil dan pembahasan
5. Kesimpulan dan saran

Berikan panduan step-by-step dan template yang bisa langsung digunakan.`,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 'report',
    name: 'Laporan & Analisis',
    icon: <FileText className="w-6 h-6" />,
    description: 'Template untuk membuat laporan dan analisis',
    template: `Buatkan laporan lengkap tentang:
[TOPIK LAPORAN]
{FILE_CONTENT}


Struktur laporan:
1. Executive Summary
2. Pendahuluan dan Latar Belakang
3. Metodologi/Pendekatan
4. Hasil dan Temuan
5. Analisis dan Pembahasan
6. Kesimpulan dan Rekomendasi
7. Lampiran (jika diperlukan)

Target audience: [TARGET PEMBACA]
Tujuan laporan: [TUJUAN LAPORAN]

Gunakan bahasa formal dan sertakan visualisasi data jika memungkinkan.`,
    color: 'from-orange-500 to-orange-600'
  },
  {
    id: 'business',
    name: 'Business & Proposal',
    icon: <Briefcase className="w-6 h-6" />,
    description: 'Template untuk proposal bisnis dan rencana kerja',
    template: `Buatkan proposal bisnis/rencana kerja untuk:
[NAMA PROJECT/BISNIS]
{FILE_CONTENT}


Komponen yang diperlukan:
1. Executive Summary
2. Deskripsi Bisnis/Project
3. Analisis Pasar/Kebutuhan
4. Strategi Implementasi
5. Timeline dan Milestone
6. Budget dan Resource Planning
7. Risk Assessment
8. ROI dan Benefit Analysis

Target: [TARGET MARKET/STAKEHOLDER]
Budget: [RANGE BUDGET]
Timeline: [DURASI PROJECT]

Buat dalam format yang profesional dan persuasif untuk presentasi ke stakeholder.`,
    color: 'from-teal-500 to-teal-600'
  },
  {
    id: 'optimization',
    name: 'Optimisasi & Debug',
    icon: <Settings className="w-6 h-6" />,
    description: 'Template untuk troubleshooting dan optimisasi',
    template: `Analisis dan optimisasi kode/sistem berikut:

{FILE_CONTENT}

Masalah yang dihadapi:
1. Performance issues
2. Code quality concerns
3. Potential bugs or errors

Yang dibutuhkan:
- Debug dan identifikasi root cause
- Solusi optimisasi performance
- Refactoring code (jika diperlukan)
- Best practices implementation
- Testing dan validation

Berikan:
1. Analisis masalah detail
2. Solusi step-by-step
3. Kode yang sudah diperbaiki
4. Penjelasan mengapa solusi ini optimal
5. Tips untuk mencegah masalah serupa`,
    color: 'from-red-500 to-red-600'
  },
  {
    id: 'creative',
    name: 'Content & Creative',
    icon: <Brain className="w-6 h-6" />,
    description: 'Template untuk konten kreatif dan copywriting',
    template: `Buatkan konten kreatif untuk:
[JENIS KONTEN] - [TOPIK/BRAND]
{FILE_CONTENT}


Spesifikasi:
- Platform: [PLATFORM TARGET]
- Audience: [TARGET AUDIENCE]
- Tone: [TONE OF VOICE]
- Panjang: [WORD COUNT/DURATION]
- Tujuan: [MARKETING/AWARENESS GOAL]

Requirements:
1. Hook yang menarik perhatian
2. Value proposition yang jelas
3. Call-to-action yang kuat
4. SEO optimized (jika untuk web)
5. Brand consistency

Format output:
- [FORMAT 1: Headlines/Judul]
- [FORMAT 2: Body content]
- [FORMAT 3: CTA variations]
- [FORMAT 4: Hashtags/keywords]`,
    color: 'from-pink-500 to-pink-600'
  },
  {
    id: 'automation',
    name: 'Automation & Workflow',
    icon: <Zap className="w-6 h-6" />,
    description: 'Template untuk automasi dan workflow optimization',
    template: `Buatkan sistem automasi untuk:
[PROSES/WORKFLOW YANG INGIN DIOTOMASI]
{FILE_CONTENT}


Current process:
1. [STEP 1 MANUAL]
2. [STEP 2 MANUAL]
3. [STEP 3 MANUAL]

Tools tersedia:
- [TOOL 1]
- [TOOL 2]
- [TOOL 3]

Yang dibutuhkan:
1. Mapping workflow automation
2. Script/kode automasi
3. Integration antar tools/sistem
4. Error handling dan monitoring
5. Documentation dan SOP

Deliverables:
- Automated workflow design
- Implementation code/script
- Testing scenarios
- Maintenance guide
- ROI calculation`,
    color: 'from-indigo-500 to-indigo-600'
  }
];

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<BundlePreset | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption>(styleOptions[0]);
  const [generatedPrompts, setGeneratedPrompts] = useState<Prompt[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [previewContent, setPreviewContent] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      let content = '';
      
      if (file.type === 'text/plain') {
        content = await file.text();
      } else if (file.type === 'application/pdf') {
        content = `[PDF Content from ${file.name}]\n\nNote: PDF content will be extracted and processed. This is a placeholder for the actual PDF content that would be parsed in a real implementation.`;
      } else {
        throw new Error('Unsupported file type. Please upload .txt or .pdf files only.');
      }
      
      setUploadedFile({
        name: file.name,
        content: content,
        type: file.type
      });
    } catch (error) {
      alert('Error reading file: ' + (error as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const removeUploadedFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const generateAutoFileName = (template: PromptTemplate, style: StyleOption, fileSource?: string) => {
    const baseFileName = template.name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    const styleTag = style.id;
    const sourceTag = fileSource ? `_${fileSource.split('.')[0].toLowerCase().replace(/[^a-z0-9]/g, '')}` : '';
    const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    
    return `${baseFileName}${sourceTag}_${styleTag}_${timestamp}`;
  };

  const updatePreview = () => {
    if (!selectedTemplate) return;
    
    let content = selectedTemplate.template;
    
    if (uploadedFile) {
      content = content.replace('{FILE_CONTENT}', uploadedFile.content);
    }
    
    if (customInput && customInput.trim()) {
      content = content.replace(/\[.*?\]/g, customInput);
    }
    
    content += selectedStyle.modifier;
    
    setPreviewContent(content);
  };

  const generatePrompt = (template: PromptTemplate, customization?: string, fileContent?: string) => {
    setIsGenerating(true);
    
    setTimeout(() => {
      let content = template.template;
      
      if (fileContent) {
        content = content.replace('{FILE_CONTENT}', fileContent);
      }
      
      if (customization && customization.trim()) {
        content = content.replace(/\[.*?\]/g, customization);
      }
      
      content += selectedStyle.modifier;
      
      const autoFileName = generateAutoFileName(template, selectedStyle, uploadedFile?.name);
      
      const newPrompt: Prompt = {
        id: Date.now().toString(),
        category: template.name,
        title: `${autoFileName}.txt`,
        content: content,
        createdAt: new Date(),
        sourceFile: uploadedFile?.name,
        style: selectedStyle.name
      };
      
      setGeneratedPrompts(prev => [newPrompt, ...prev]);
      setIsGenerating(false);
      setCustomInput('');
      setSelectedTemplate(null);
      setUploadedFile(null);
      setShowPreview(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 1500);
  };

  const generateBundle = (bundle: BundlePreset) => {
    setIsGenerating(true);
    const bundleId = Date.now().toString();
    
    setTimeout(() => {
      const newPrompts: Prompt[] = [];
      
      bundle.templates.forEach((templateId, index) => {
        const template = promptTemplates.find(t => t.id === templateId);
        if (!template) return;
        
        let content = template.template;
        
        if (uploadedFile) {
          content = content.replace('{FILE_CONTENT}', uploadedFile.content);
        }
        
        if (customInput && customInput.trim()) {
          content = content.replace(/\[.*?\]/g, customInput);
        }
        
        content += selectedStyle.modifier;
        
        const autoFileName = generateAutoFileName(template, selectedStyle, uploadedFile?.name);
        
        const newPrompt: Prompt = {
          id: (Date.now() + index).toString(),
          category: template.name,
          title: `${bundle.name.toLowerCase().replace(/\s+/g, '_')}_${autoFileName}.txt`,
          content: content,
          createdAt: new Date(),
          sourceFile: uploadedFile?.name,
          style: selectedStyle.name,
          bundleId: bundleId
        };
        
        newPrompts.push(newPrompt);
      });
      
      setGeneratedPrompts(prev => [...newPrompts, ...prev]);
      setIsGenerating(false);
      setCustomInput('');
      setSelectedBundle(null);
      setUploadedFile(null);
      setShowPreview(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 2000);
  };

  const copyPrompt = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.content);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadPrompt = (prompt: Prompt) => {
    const element = document.createElement('a');
    const file = new Blob([prompt.content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = prompt.title;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadBundle = (bundleId: string) => {
    const bundlePrompts = generatedPrompts.filter(p => p.bundleId === bundleId);
    if (bundlePrompts.length === 0) return;
    
    bundlePrompts.forEach((prompt, index) => {
      setTimeout(() => downloadPrompt(prompt), index * 100);
    });
  };

  const downloadAllPrompts = () => {
    if (generatedPrompts.length === 0) return;
    
    generatedPrompts.forEach((prompt, index) => {
      setTimeout(() => downloadPrompt(prompt), index * 100);
    });
  };

  const clearAllPrompts = () => {
    setGeneratedPrompts([]);
  };

  const groupedPrompts = generatedPrompts.reduce((acc, prompt) => {
    if (prompt.bundleId) {
      if (!acc[prompt.bundleId]) {
        acc[prompt.bundleId] = [];
      }
      acc[prompt.bundleId].push(prompt);
    } else {
      if (!acc['individual']) {
        acc['individual'] = [];
      }
      acc['individual'].push(prompt);
    }
    return acc;
  }, {} as Record<string, Prompt[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">PromptPack Generator™ <span className="text-sm bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-2 py-1 rounded-full font-bold">v2.1</span></h1>
                <p className="text-purple-200 text-sm">Professional Prompt Creation Tool with Style Engine</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-white font-semibold">{generatedPrompts.length} Prompts Generated</p>
                <p className="text-purple-200 text-sm">Ready for Export & Sale</p>
              </div>
              {generatedPrompts.length > 0 && (
                <button
                  onClick={downloadAllPrompts}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 flex items-center space-x-2 shadow-lg"
                >
                  <Archive className="w-4 h-4" />
                  <span>Export All</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Style Selector */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center space-x-2">
              <Palette className="w-6 h-6" />
              <span>Pilih Style Output</span>
            </h2>
            <p className="text-purple-200">Tentukan gaya bahasa untuk semua prompt yang akan di-generate</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {styleOptions.map((style) => (
              <div
                key={style.id}
                onClick={() => setSelectedStyle(style)}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 border cursor-pointer transition-all duration-300 hover:scale-105 ${
                  selectedStyle.id === style.id 
                    ? 'border-white/60 bg-white/20 ring-2 ring-purple-400' 
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <div className={`w-10 h-10 bg-gradient-to-r ${style.color} rounded-lg flex items-center justify-center mb-3`}>
                  {style.icon}
                </div>
                <h3 className="text-white font-bold mb-1">{style.name}</h3>
                <p className="text-purple-200 text-sm">{style.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bundle Presets */}
        <div className="mb-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center space-x-2">
              <Package className="w-6 h-6" />
              <span>Bundle Presets</span>
            </h2>
            <p className="text-purple-200">Generate multiple prompts sekaligus dalam satu paket siap jual</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bundlePresets.map((bundle) => (
              <div
                key={bundle.id}
                onClick={() => setSelectedBundle(bundle)}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/15 group"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${bundle.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  {bundle.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{bundle.name}</h3>
                <p className="text-purple-200 text-sm mb-3">{bundle.description}</p>
                <div className="flex flex-wrap gap-1">
                  {bundle.templates.map(templateId => {
                    const template = promptTemplates.find(t => t.id === templateId);
                    return template ? (
                      <span key={templateId} className="text-xs bg-purple-500/20 text-purple-200 px-2 py-1 rounded">
                        {template.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Templates */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">Individual Templates</h2>
            <p className="text-purple-200 text-lg max-w-2xl mx-auto">
              Atau pilih template individual untuk generate prompt spesifik
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promptTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template)}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/15 group"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${template.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  {template.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{template.name}</h3>
                <p className="text-purple-200 text-sm leading-relaxed">{template.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bundle Generation Modal */}
        {selectedBundle && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${selectedBundle.color} rounded-lg flex items-center justify-center`}>
                    {selectedBundle.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedBundle.name}</h3>
                    <p className="text-gray-600 text-sm">{selectedBundle.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedBundle(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-3">Templates yang akan di-generate:</h4>
                <div className="space-y-2">
                  {selectedBundle.templates.map(templateId => {
                    const template = promptTemplates.find(t => t.id === templateId);
                    return template ? (
                      <div key={templateId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-8 h-8 bg-gradient-to-r ${template.color} rounded-lg flex items-center justify-center`}>
                          {template.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{template.name}</p>
                          <p className="text-sm text-gray-600">{template.description}</p>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload File (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors duration-200">
                  {uploadedFile ? (
                    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <File className="w-5 h-5 text-gray-500" />
                        <div className="text-left">
                          <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                          <p className="text-xs text-gray-500">{uploadedFile.type}</p>
                        </div>
                      </div>
                      <button
                        onClick={removeUploadedFile}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".txt,.pdf"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="bundle-file-upload"
                      />
                      <label
                        htmlFor="bundle-file-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        {isUploading ? (
                          <div className="w-8 h-8 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin mb-2"></div>
                        ) : (
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        )}
                        <p className="text-sm text-gray-600 mb-1">
                          {isUploading ? 'Uploading...' : 'Click to upload file'}
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports .txt and .pdf files
                        </p>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customization (Opsional)
                </label>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Masukkan detail spesifik untuk menggantikan placeholder dalam template..."
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="mb-6">
                <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <div className={`w-8 h-8 bg-gradient-to-r ${selectedStyle.color} rounded-lg flex items-center justify-center`}>
                    {selectedStyle.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Style: {selectedStyle.name}</p>
                    <p className="text-sm text-gray-600">{selectedStyle.description}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedBundle(null)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => generateBundle(selectedBundle)}
                  disabled={isGenerating}
                  className="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Generating Bundle...</span>
                    </>
                  ) : (
                    <>
                      <Package className="w-4 h-4" />
                      <span>Generate Bundle ({selectedBundle.templates.length} prompts)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Individual Template Modal */}
        {selectedTemplate && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 bg-gradient-to-r ${selectedTemplate.color} rounded-lg flex items-center justify-center`}>
                    {selectedTemplate.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedTemplate.name}</h3>
                    <p className="text-gray-600 text-sm">{selectedTemplate.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload File (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors duration-200">
                  {uploadedFile ? (
                    <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <File className="w-5 h-5 text-gray-500" />
                        <div className="text-left">
                          <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                          <p className="text-xs text-gray-500">{uploadedFile.type}</p>
                        </div>
                      </div>
                      <button
                        onClick={removeUploadedFile}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".txt,.pdf"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer flex flex-col items-center"
                      >
                        {isUploading ? (
                          <div className="w-8 h-8 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin mb-2"></div>
                        ) : (
                          <Upload className="w-8 h-8 text-gray-400 mb-2" />
                        )}
                        <p className="text-sm text-gray-600 mb-1">
                          {isUploading ? 'Uploading...' : 'Click to upload file'}
                        </p>
                        <p className="text-xs text-gray-500">
                          Supports .txt and .pdf files
                        </p>
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Customization (Opsional)
                </label>
                <textarea
                  value={customInput}
                  onChange={(e) => {
                    setCustomInput(e.target.value);
                    updatePreview();
                  }}
                  placeholder="Masukkan detail spesifik untuk menggantikan placeholder dalam template..."
                  className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">Live Preview:</h4>
                  <button
                    onClick={() => {
                      updatePreview();
                      setShowPreview(!showPreview);
                    }}
                    className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 text-sm font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{showPreview ? 'Hide' : 'Show'} Preview</span>
                  </button>
                </div>
                {showPreview && (
                  <div className="bg-gray-50 p-4 rounded-lg border text-sm text-gray-700 max-h-40 overflow-y-auto whitespace-pre-wrap">
                    {previewContent || 'Preview will appear here...'}
                  </div>
                )}
              </div>

              <div className="mb-6">
                <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                  <div className={`w-8 h-8 bg-gradient-to-r ${selectedStyle.color} rounded-lg flex items-center justify-center`}>
                    {selectedStyle.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Style: {selectedStyle.name}</p>
                    <p className="text-sm text-gray-600">{selectedStyle.description}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => generatePrompt(selectedTemplate, customInput, uploadedFile?.content)}
                  disabled={isGenerating}
                  className="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 flex items-center space-x-2 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Generate Prompt</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Generated Prompts */}
        {generatedPrompts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Generated PromptPacks</h2>
                <p className="text-purple-200">Siap untuk di-export dan dijual sebagai PromptPack profesional</p>
              </div>
              <button
                onClick={clearAllPrompts}
                className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors duration-200"
              >
                Clear All
              </button>
            </div>

            {/* Bundle Groups */}
            {Object.entries(groupedPrompts).map(([groupId, prompts]) => (
              <div key={groupId} className="mb-8">
                {groupId !== 'individual' && (
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Package className="w-5 h-5 text-purple-300" />
                      <h3 className="text-lg font-bold text-white">Bundle Pack ({prompts.length} prompts)</h3>
                    </div>
                    <button
                      onClick={() => downloadBundle(groupId)}
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-indigo-600 hover:to-indigo-700 transition-all duration-200 flex items-center space-x-2 text-sm"
                    >
                      <Archive className="w-4 h-4" />
                      <span>Download Bundle</span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {prompts.map((prompt) => (
                    <div key={prompt.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-white mb-1">{prompt.title}</h3>
                          <div className="flex items-center space-x-2 text-purple-200 text-sm">
                            <span>Generated {prompt.createdAt.toLocaleString()}</span>
                            <span className="text-xs bg-purple-500/20 px-2 py-1 rounded">
                              {prompt.style}
                            </span>
                            {prompt.sourceFile && (
                              <span className="text-xs bg-blue-500/20 px-2 py-1 rounded">
                                📎 {prompt.sourceFile}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="bg-purple-500/20 text-purple-200 px-3 py-1 rounded-full text-xs font-medium">
                          {prompt.category}
                        </span>
                      </div>

                      <div className="bg-black/20 rounded-lg p-4 mb-4 max-h-40 overflow-y-auto">
                        <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                          {prompt.content}
                        </pre>
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={() => copyPrompt(prompt)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                        >
                          {copiedId === prompt.id ? (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => downloadPrompt(prompt)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {generatedPrompts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-12 h-12 text-purple-300" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Belum Ada PromptPack Generated</h3>
            <p className="text-purple-200 max-w-md mx-auto">
              Pilih style, lalu pilih bundle preset atau template individual untuk mulai generate prompt profesional yang siap dijual.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-white/5 backdrop-blur-sm border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-purple-200 mb-2">
              Made with ❤️ for Prompt Entrepreneurs
            </p>
            <p className="text-purple-300 text-sm">
              v2.1 - Now with Style Engine & Bundle Presets • Ready to sell on Gumroad, Notion, and other platforms
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;