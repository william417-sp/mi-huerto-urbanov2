import React, { useState } from 'react';
import { Camera, Upload, Search, AlertTriangle, CheckCircle, Leaf } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PestSolver() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const commonProblems = [
    {
      id: 1,
      name: 'Áfidos (Pulgones)',
      severity: 'medium',
      description: 'Pequeños insectos que chupan la savia de las plantas',
      symptoms: ['Hojas amarillentas', 'Crecimiento stunted', 'Melaza pegajosa'],
      treatment: [
        'Rociar con agua jabonosa (1 cucharada de jabón por litro)',
        'Introducir mariquitas como control biológico',
        'Plantar albahaca cerca como repelente natural'
      ],
      prevention: ['Inspección regular', 'Evitar exceso de nitrógeno', 'Buena ventilación'],
      image: 'https://images.unsplash.com/photo-1635496027081-83776d66cc37?w=400'
    },
    {
      id: 2,
      name: 'Mildiú Polvoriento',
      severity: 'high',
      description: 'Hongo que forma una capa blanca en las hojas',
      symptoms: ['Polvo blanco en hojas', 'Hojas amarillentas', 'Caída prematura de hojas'],
      treatment: [
        'Mezcla de bicarbonato: 1 cucharadita por litro de agua',
        'Mejorar circulación de aire',
        'Remover hojas afectadas inmediatamente'
      ],
      prevention: ['Evitar riego por aspersión', 'Espaciado adecuado', 'Riego matutino'],
      image: 'https://images.unsplash.com/photo-1574263867128-4f0ea4436a40?w=400'
    },
    {
      id: 3,
      name: 'Cochinillas',
      severity: 'medium',
      description: 'Insectos pequeños con apariencia algodonosa',
      symptoms: ['Manchas blancas algodonosas', 'Hojas pegajosas', 'Debilitamiento general'],
      treatment: [
        'Alcohol isopropílico con hisopo en cada insecto',
        'Aceite de neem diluido',
        'Limpieza manual con agua'
      ],
      prevention: ['Cuarentena de plantas nuevas', 'Inspección regular', 'Evitar sobrefertilización'],
      image: 'https://images.unsplash.com/photo-1628374704923-98b2a7ad37b8?w=400'
    },
    {
      id: 4,
      name: 'Manchas Foliares',
      severity: 'low',
      description: 'Manchas oscuras causadas por hongos',
      symptoms: ['Manchas marrones o negras', 'Bordes amarillos en manchas', 'Hojas que se marchitan'],
      treatment: [
        'Remover hojas afectadas',
        'Fungicida orgánico de cobre',
        'Mejorar drenaje del suelo'
      ],
      prevention: ['Riego al nivel del suelo', 'Rotación de cultivos', 'Desinfección de herramientas'],
      image: 'https://images.unsplash.com/photo-1542601098-3adb3c54d4d0?w=400'
    }
  ];

  const severityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300'
  };

  const severityLabels = {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta'
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        simulateAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    
    // Simular análisis de IA
    setTimeout(() => {
      setAnalysisResult({
        problem: commonProblems[0], // Simular detección de áfidos
        confidence: 87,
        recommendations: [
          'Problema identificado: Áfidos con 87% de confianza',
          'Trata inmediatamente para evitar propagación',
          'Revisa plantas cercanas por posible infestación'
        ]
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const takePhoto = () => {
    // En una app real, esto abriría la cámara
    alert('En una aplicación real, esto abriría la cámara para tomar una foto');
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h1 className="text-2xl text-green-800 mb-2">Solucionador de Plagas</h1>
        <p className="text-gray-600">Identifica y trata problemas en tus plantas</p>
      </div>

      <Tabs defaultValue="camera" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="camera">Identificar</TabsTrigger>
          <TabsTrigger value="library">Biblioteca</TabsTrigger>
        </TabsList>
        
        <TabsContent value="camera" className="space-y-4">
          {/* Captura de imagen */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-orange-600" />
                Identificación Inteligente
              </CardTitle>
              <CardDescription>
                Toma una foto o sube una imagen del problema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!selectedImage ? (
                <div className="space-y-3">
                  <Button onClick={takePhoto} className="w-full" size="lg">
                    <Camera className="w-5 h-5 mr-2" />
                    Tomar Foto
                  </Button>
                  
                  <div className="text-center text-gray-500">o</div>
                  
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <Button variant="outline" className="w-full" size="lg" asChild>
                      <span>
                        <Upload className="w-5 h-5 mr-2" />
                        Subir Imagen
                      </span>
                    </Button>
                  </label>
                </div>
              ) : (
                <div className="space-y-4">
                  <ImageWithFallback
                    src={selectedImage}
                    alt="Imagen para análisis"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  
                  {isAnalyzing && (
                    <div className="text-center p-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-2"></div>
                      <p className="text-sm text-gray-600">Analizando imagen...</p>
                    </div>
                  )}
                  
                  {analysisResult && (
                    <Card className="border-green-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-green-800">
                          <CheckCircle className="w-5 h-5" />
                          Problema Identificado
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{analysisResult.problem.name}</h3>
                          <Badge className={severityColors[analysisResult.problem.severity]}>
                            {severityLabels[analysisResult.problem.severity]}
                          </Badge>
                        </div>
                        
                        <p className="text-sm text-gray-600">
                          {analysisResult.problem.description}
                        </p>
                        
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="text-sm text-blue-800 font-medium mb-2">
                            Confianza: {analysisResult.confidence}%
                          </p>
                          <ul className="text-sm text-blue-700 space-y-1">
                            {analysisResult.recommendations.map((rec, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="text-blue-600 text-xs mt-1">•</span>
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => {
                            setSelectedImage(null);
                            setAnalysisResult(null);
                          }}
                        >
                          Analizar Nueva Imagen
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="library" className="space-y-4">
          {/* Biblioteca de problemas comunes */}
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-4 h-4 text-gray-400" />
            <Input placeholder="Buscar problema..." />
          </div>
          
          <div className="space-y-4">
            {commonProblems.map((problem) => (
              <Card key={problem.id} className="overflow-hidden">
                <div className="relative h-32">
                  <ImageWithFallback
                    src={problem.image}
                    alt={problem.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={severityColors[problem.severity]}>
                      {severityLabels[problem.severity]}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-lg">{problem.name}</CardTitle>
                  <CardDescription>{problem.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <Tabs defaultValue="symptoms" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="symptoms" className="text-xs">Síntomas</TabsTrigger>
                      <TabsTrigger value="treatment" className="text-xs">Tratamiento</TabsTrigger>
                      <TabsTrigger value="prevention" className="text-xs">Prevención</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="symptoms" className="mt-3">
                      <ul className="text-sm space-y-1">
                        {problem.symptoms.map((symptom, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <AlertTriangle className="w-3 h-3 text-orange-500 mt-1 flex-shrink-0" />
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                    
                    <TabsContent value="treatment" className="mt-3">
                      <ul className="text-sm space-y-2">
                        {problem.treatment.map((treatment, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-500 mt-1 flex-shrink-0" />
                            <span>{treatment}</span>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                    
                    <TabsContent value="prevention" className="mt-3">
                      <ul className="text-sm space-y-1">
                        {problem.prevention.map((prevention, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Leaf className="w-3 h-3 text-blue-500 mt-1 flex-shrink-0" />
                            <span>{prevention}</span>
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Consejos generales */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">💡 Consejos para Puerto Rico</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-green-700 space-y-2">
          <p>• La humedad alta favorece hongos - asegura buena ventilación</p>
          <p>• Los insectos son más activos en clima cálido - inspecciona diariamente</p>
          <p>• Usa remedios orgánicos seguros para el clima tropical</p>
          <p>• La temporada lluviosa (mayo-noviembre) requiere más vigilancia</p>
        </CardContent>
      </Card>
    </div>
  );
}