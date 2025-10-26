import React, { useState, useEffect } from 'react';
import { Plus, Edit, Sun, MapPin, Ruler, Save, Lightbulb, TrendingUp, AlertTriangle, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MyGardenProps {
  user: any;
}

export function MyGarden({ user }: MyGardenProps) {
  const [gardenSetup, setGardenSetup] = useState({
    spaceType: 'balcony',
    size: '2x3 metros',
    sunlight: '6-8 horas',
    location: 'San Juan',
    isConfigured: true
  });

  const [myPlants, setMyPlants] = useState([
    {
      id: 1,
      name: 'Ají Dulce',
      plantedDate: '2024-01-15',
      expectedHarvest: '2024-04-15',
      status: 'growing',
      notes: 'Creciendo muy bien, primeras flores apareciendo',
      position: { x: 1, y: 1 }
    },
    {
      id: 2,
      name: 'Recao',
      plantedDate: '2024-02-01',
      expectedHarvest: '2024-03-15',
      status: 'ready',
      notes: 'Listo para cosechar',
      position: { x: 1, y: 2 }
    },
    {
      id: 3,
      name: 'Tomate Cherry',
      plantedDate: '2024-02-10',
      expectedHarvest: '2024-05-01',
      status: 'growing',
      notes: 'Necesita más soporte pronto',
      position: { x: 2, y: 1 }
    }
  ]);

  const [showSetupDialog, setShowSetupDialog] = useState(false);
  const [showAddPlantDialog, setShowAddPlantDialog] = useState(false);
  const [intelligentSuggestions, setIntelligentSuggestions] = useState([]);
  const [newPlantForm, setNewPlantForm] = useState({
    name: '',
    plantedDate: '',
    notes: '',
    position: { x: 1, y: 1 }
  });

  const statusColors = {
    growing: 'bg-yellow-100 text-yellow-800',
    ready: 'bg-green-100 text-green-800',
    harvested: 'bg-gray-100 text-gray-800'
  };

  const statusLabels = {
    growing: 'Creciendo',
    ready: 'Listo',
    harvested: 'Cosechado'
  };

  // Base de datos de plantas con información específica de Puerto Rico
  const plantDatabase = {
    'Ají Dulce': { 
      companionPlants: ['Tomate', 'Albahaca'], 
      incompatibleWith: ['Fennel'], 
      sunRequirement: 'full', 
      spaceNeeded: 1, 
      harvestTime: 90,
      prClimate: 'excellent',
      tips: 'Perfecto para el clima tropical de PR. Planta cada 2-3 meses para cosecha continua.'
    },
    'Recao': { 
      companionPlants: ['Tomate', 'Ají'], 
      incompatibleWith: [], 
      sunRequirement: 'partial', 
      spaceNeeded: 0.5, 
      harvestTime: 45,
      prClimate: 'excellent',
      tips: 'Crece muy rápido en PR. Ideal para principiantes.'
    },
    'Tomate Cherry': { 
      companionPlants: ['Albahaca', 'Recao', 'Ají'], 
      incompatibleWith: ['Fennel'], 
      sunRequirement: 'full', 
      spaceNeeded: 1, 
      harvestTime: 75,
      prClimate: 'good',
      tips: 'Variedades cherry funcionan mejor que tomates grandes en el clima húmedo de PR.'
    },
    'Albahaca Tropical': { 
      companionPlants: ['Tomate', 'Ají'], 
      incompatibleWith: [], 
      sunRequirement: 'partial', 
      spaceNeeded: 0.5, 
      harvestTime: 30,
      prClimate: 'excellent',
      tips: 'Albahaca tropical resistente al calor. Pellizca las flores para mantener hojas tiernas.'
    },
    'Gandules': { 
      companionPlants: ['Yautía'], 
      incompatibleWith: ['Tomate'], 
      sunRequirement: 'full', 
      spaceNeeded: 2, 
      harvestTime: 120,
      prClimate: 'excellent',
      tips: 'Planta nacional de PR. Fija nitrógeno al suelo beneficiando otras plantas.'
    },
    'Yautía': { 
      companionPlants: ['Gandules'], 
      incompatibleWith: [], 
      sunRequirement: 'partial', 
      spaceNeeded: 1.5, 
      harvestTime: 210,
      prClimate: 'excellent',
      tips: 'Crece bien en sombra parcial. Las hojas jóvenes son comestibles.'
    },
    'Plátano Enano': { 
      companionPlants: [], 
      incompatibleWith: [], 
      sunRequirement: 'full', 
      spaceNeeded: 3, 
      harvestTime: 365,
      prClimate: 'excellent',
      tips: 'Variedades enanas perfectas para contenedores grandes en balcones.'
    },
    'Cilantro': { 
      companionPlants: ['Tomate', 'Ají'], 
      incompatibleWith: [], 
      sunRequirement: 'partial', 
      spaceNeeded: 0.5, 
      harvestTime: 35,
      prClimate: 'moderate',
      tips: 'Se va a semilla rápido en calor. Planta en sucesión cada 2 semanas.'
    },
    'Pimientos Cubanelle': { 
      companionPlants: ['Tomate', 'Albahaca'], 
      incompatibleWith: [], 
      sunRequirement: 'full', 
      spaceNeeded: 1, 
      harvestTime: 85,
      prClimate: 'excellent',
      tips: 'Variedad tradicional de PR. Excelente para sofrito casero.'
    },
    'Berenjena Asiática': { 
      companionPlants: ['Tomate'], 
      incompatibleWith: [], 
      sunRequirement: 'full', 
      spaceNeeded: 1.5, 
      harvestTime: 95,
      prClimate: 'excellent',
      tips: 'Variedades asiáticas más resistentes al calor que las europeas.'
    }
  };

  // Función para generar sugerencias inteligentes basadas en el jardín actual
  const generateIntelligentSuggestions = () => {
    const suggestions = [];
    const currentPlantNames = myPlants.map(p => p.name);
    const occupiedSpaces = myPlants.length;
    const availableSpaces = 6 - occupiedSpaces;
    
    // Análisis de compatibilidad
    const compatibilityAnalysis = analyzeCompatibility();
    if (compatibilityAnalysis.conflicts.length > 0) {
      suggestions.push({
        type: 'warning',
        title: 'Conflictos de Compatibilidad Detectados',
        description: `${compatibilityAnalysis.conflicts.join(', ')} pueden no crecer bien juntas.`,
        action: 'Considera relocalizarlas o reemplazar una de ellas.',
        priority: 'high',
        icon: 'AlertTriangle'
      });
    }

    // Sugerencias de plantas compañeras
    const companionSuggestions = getCompanionPlantSuggestions();
    companionSuggestions.forEach(suggestion => {
      suggestions.push({
        type: 'companion',
        title: `Añade ${suggestion.plant}`,
        description: `Perfecta compañera para tu ${suggestion.existingPlant}. ${plantDatabase[suggestion.plant]?.tips}`,
        action: 'Agregar a una posición cercana',
        priority: 'medium',
        icon: 'TrendingUp'
      });
    });

    // Optimización del espacio
    if (availableSpaces > 0) {
      const spaceOptimization = getSpaceOptimizationSuggestions();
      spaceOptimization.forEach(suggestion => {
        suggestions.push({
          type: 'optimization',
          title: suggestion.title,
          description: suggestion.description,
          action: suggestion.action,
          priority: 'medium',
          icon: 'Lightbulb'
        });
      });
    }

    // Rotación de cultivos
    const rotationSuggestions = getRotationSuggestions();
    rotationSuggestions.forEach(suggestion => {
      suggestions.push({
        type: 'rotation',
        title: suggestion.title,
        description: suggestion.description,
        action: suggestion.action,
        priority: 'low',
        icon: 'Sun'
      });
    });

    // Sugerencias específicas para el clima de PR
    const climateSuggestions = getClimateSpecificSuggestions();
    climateSuggestions.forEach(suggestion => {
      suggestions.push(suggestion);
    });

    return suggestions.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }).slice(0, 4); // Limitar a 4 sugerencias principales
  };

  const analyzeCompatibility = () => {
    const conflicts = [];
    const currentPlantNames = myPlants.map(p => p.name);
    
    currentPlantNames.forEach(plant => {
      const plantInfo = plantDatabase[plant];
      if (plantInfo && plantInfo.incompatibleWith) {
        plantInfo.incompatibleWith.forEach(incompatible => {
          if (currentPlantNames.includes(incompatible)) {
            conflicts.push(`${plant} y ${incompatible}`);
          }
        });
      }
    });
    
    return { conflicts };
  };

  const getCompanionPlantSuggestions = () => {
    const suggestions = [];
    const currentPlantNames = myPlants.map(p => p.name);
    const availableCompanions = new Set();
    
    currentPlantNames.forEach(plant => {
      const plantInfo = plantDatabase[plant];
      if (plantInfo && plantInfo.companionPlants) {
        plantInfo.companionPlants.forEach(companion => {
          if (!currentPlantNames.includes(companion) && plantDatabase[companion]) {
            availableCompanions.add(companion);
            suggestions.push({
              plant: companion,
              existingPlant: plant
            });
          }
        });
      }
    });
    
    return suggestions.slice(0, 2); // Limitar a 2 sugerencias
  };

  const getSpaceOptimizationSuggestions = () => {
    const suggestions = [];
    const availableSpaces = 6 - myPlants.length;
    const sunRequirement = gardenSetup.sunlight;
    
    if (availableSpaces >= 2) {
      suggestions.push({
        title: 'Maximiza tu Espacio',
        description: `Tienes ${availableSpaces} espacios disponibles. Considera plantas de crecimiento vertical como tomates cherry.`,
        action: 'Agregar plantas verticales'
      });
    }
    
    if (sunRequirement === '6-8 horas' || sunRequirement === '8+ horas') {
      suggestions.push({
        title: 'Aprovecha el Sol Pleno',
        description: 'Tu espacio tiene excelente exposición solar. Perfecto para pimientos y ajíes.',
        action: 'Agregar plantas de sol pleno'
      });
    }
    
    return suggestions;
  };

  const getRotationSuggestions = () => {
    const suggestions = [];
    const harvestedPlants = myPlants.filter(p => p.status === 'ready');
    
    if (harvestedPlants.length > 0) {
      suggestions.push({
        title: 'Tiempo de Rotación',
        description: `${harvestedPlants[0].name} está lista para cosechar. Planifica qué plantar después.`,
        action: 'Planificar próximo cultivo'
      });
    }
    
    return suggestions;
  };

  const getClimateSpecificSuggestions = () => {
    const suggestions = [];
    const currentPlantNames = myPlants.map(p => p.name);
    
    // Sugerencias específicas para Puerto Rico
    if (!currentPlantNames.some(name => plantDatabase[name]?.prClimate === 'excellent')) {
      suggestions.push({
        type: 'climate',
        title: 'Plantas Ideales para Puerto Rico',
        description: 'Considera plantas nativas como recao, ají dulce o gandules que prosperan en nuestro clima.',
        action: 'Explorar plantas tropicales',
        priority: 'medium',
        icon: 'Sun'
      });
    }
    
    // Sugerencia de temporada (basada en fecha actual)
    const currentMonth = new Date().getMonth() + 1;
    if (currentMonth >= 11 || currentMonth <= 3) { // Temporada seca
      suggestions.push({
        type: 'seasonal',
        title: 'Temporada Seca en PR',
        description: 'Es temporada seca. Perfecta para plantar tomates, pimientos y hierbas que prefieren menos lluvia.',
        action: 'Aprovechar temporada seca',
        priority: 'low',
        icon: 'Sun'
      });
    }
    
    return suggestions;
  };

  // Efecto para regenerar sugerencias cuando cambia el jardín
  useEffect(() => {
    const newSuggestions = generateIntelligentSuggestions();
    setIntelligentSuggestions(newSuggestions);
  }, [myPlants, gardenSetup]);

  const getAvailablePosition = () => {
    for (let x = 1; x <= 2; x++) {
      for (let y = 1; y <= 3; y++) {
        const occupied = myPlants.some(p => p.position.x === x && p.position.y === y);
        if (!occupied) {
          return { x, y };
        }
      }
    }
    return { x: 1, y: 1 }; // Fallback
  };

  const addNewPlant = () => {
    if (newPlantForm.name && newPlantForm.plantedDate) {
      const plantInfo = plantDatabase[newPlantForm.name];
      const harvestTime = plantInfo?.harvestTime || 90;
      const plantedDate = new Date(newPlantForm.plantedDate);
      const expectedHarvest = new Date(plantedDate);
      expectedHarvest.setDate(expectedHarvest.getDate() + harvestTime);
      
      const newPlant = {
        id: Date.now(),
        name: newPlantForm.name,
        plantedDate: newPlantForm.plantedDate,
        expectedHarvest: expectedHarvest.toISOString().split('T')[0],
        status: 'growing',
        notes: newPlantForm.notes,
        position: getAvailablePosition()
      };
      
      setMyPlants([...myPlants, newPlant]);
      setNewPlantForm({ name: '', plantedDate: '', notes: '', position: { x: 1, y: 1 } });
      setShowAddPlantDialog(false);
    }
  };

  const getSuggestionIcon = (iconName) => {
    const icons = {
      'Lightbulb': Lightbulb,
      'TrendingUp': TrendingUp,
      'AlertTriangle': AlertTriangle,
      'Sun': Sun
    };
    const Icon = icons[iconName] || Lightbulb;
    return <Icon className="w-5 h-5" />;
  };



  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h1 className="text-2xl text-green-800 mb-2">Mi Jardín</h1>
        <p className="text-gray-600">Planifica y administra tu huerto urbano</p>
      </div>

      {/* Configuración del espacio */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-green-600" />
              Mi Espacio
            </span>
            <Button variant="outline" size="sm" onClick={() => setShowSetupDialog(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Editar
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Tipo de espacio</p>
              <p className="capitalize">{gardenSetup.spaceType === 'balcony' ? 'Balcón' : gardenSetup.spaceType}</p>
            </div>
            <div>
              <p className="text-gray-600">Tamaño</p>
              <p>{gardenSetup.size}</p>
            </div>
            <div>
              <p className="text-gray-600">Sol diario</p>
              <p>{gardenSetup.sunlight}</p>
            </div>
            <div>
              <p className="text-gray-600">Ubicación</p>
              <p>{gardenSetup.location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visualización del jardín */}
      <Card>
        <CardHeader>
          <CardTitle>Distribución del Jardín</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1745415271518-e3844abfec58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdhcmRlbmluZyUyMGJhbGNvbnl8ZW58MXx8fHwxNzU2OTI2NDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Jardín en balcón"
              className="w-full h-40 object-cover rounded-lg opacity-20"
            />
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-3 gap-2 p-4">
              {Array.from({ length: 6 }, (_, index) => {
                const plant = myPlants.find(p => 
                  p.position.x === Math.floor(index / 3) + 1 && 
                  p.position.y === (index % 3) + 1
                );
                
                return (
                  <div
                    key={index}
                    className={`border-2 border-dashed rounded-lg flex items-center justify-center text-xs ${
                      plant ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-gray-50'
                    }`}
                  >
                    {plant ? (
                      <div className="text-center">
                        <p className="text-green-800">{plant.name}</p>
                        <Badge 
                          className={`text-xs mt-1 ${statusColors[plant.status]}`}
                          variant="secondary"
                        >
                          {statusLabels[plant.status]}
                        </Badge>
                      </div>
                    ) : (
                      <span className="text-gray-500">Vacío</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mis plantas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Mis Plantas ({myPlants.length})</span>
            <Button size="sm" onClick={() => setShowAddPlantDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {myPlants.map((plant) => (
            <div key={plant.id} className="p-3 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">{plant.name}</h4>
                <Badge className={statusColors[plant.status]} variant="secondary">
                  {statusLabels[plant.status]}
                </Badge>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Plantado: {new Date(plant.plantedDate).toLocaleDateString()}</p>
                <p>Cosecha esperada: {new Date(plant.expectedHarvest).toLocaleDateString()}</p>
                {plant.notes && <p className="italic">"{plant.notes}"</p>}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Estadísticas del Jardín */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Análisis de tu Jardín
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{myPlants.length}</div>
              <div className="text-blue-700">Plantas Activas</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {myPlants.filter(p => p.status === 'ready').length}
              </div>
              <div className="text-green-700">Listas para Cosechar</div>
            </div>
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {Math.round((myPlants.length / 6) * 100)}%
              </div>
              <div className="text-yellow-700">Espacio Utilizado</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(myPlants.map(p => {
                  const plantInfo = plantDatabase[p.name];
                  return plantInfo ? plantInfo.companionPlants.length : 0;
                })).size}
              </div>
              <div className="text-purple-700">Compatibilidad</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sugerencias Inteligentes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-600" />
            Sugerencias Inteligentes
          </CardTitle>
          <CardDescription>
            Análisis personalizado basado en tu jardín actual y clima de Puerto Rico
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {intelligentSuggestions.length > 0 ? (
            intelligentSuggestions.map((suggestion, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-lg border-l-4 ${
                  suggestion.priority === 'high' 
                    ? 'bg-red-50 border-l-red-400 border-red-200' 
                    : suggestion.priority === 'medium'
                    ? 'bg-blue-50 border-l-blue-400 border-blue-200'
                    : 'bg-green-50 border-l-green-400 border-green-200'
                } border-r border-t border-b`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${
                    suggestion.priority === 'high' 
                      ? 'bg-red-100 text-red-600' 
                      : suggestion.priority === 'medium'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-green-100 text-green-600'
                  }`}>
                    {getSuggestionIcon(suggestion.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className={`font-medium ${
                        suggestion.priority === 'high' 
                          ? 'text-red-800' 
                          : suggestion.priority === 'medium'
                          ? 'text-blue-800'
                          : 'text-green-800'
                      }`}>
                        {suggestion.title}
                      </h4>
                      <Badge 
                        variant="outline" 
                        className={
                          suggestion.priority === 'high' 
                            ? 'border-red-300 text-red-700' 
                            : suggestion.priority === 'medium'
                            ? 'border-blue-300 text-blue-700'
                            : 'border-green-300 text-green-700'
                        }
                      >
                        {suggestion.priority === 'high' ? 'Importante' 
                         : suggestion.priority === 'medium' ? 'Recomendado' 
                         : 'Opcional'}
                      </Badge>
                    </div>
                    <p className={`text-sm mb-2 ${
                      suggestion.priority === 'high' 
                        ? 'text-red-700' 
                        : suggestion.priority === 'medium'
                        ? 'text-blue-700'
                        : 'text-green-700'
                    }`}>
                      {suggestion.description}
                    </p>
                    <p className="text-xs font-medium text-gray-600">
                      💡 {suggestion.action}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Lightbulb className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Agrega más plantas para recibir sugerencias personalizadas</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Próximas Acciones Recomendadas */}
      {myPlants.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-600" />
              Próximas Acciones
            </CardTitle>
            <CardDescription>
              Basado en el estado actual de tus plantas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {myPlants
              .sort((a, b) => new Date(a.expectedHarvest) - new Date(b.expectedHarvest))
              .slice(0, 3)
              .map((plant, index) => {
                const daysToHarvest = Math.ceil(
                  (new Date(plant.expectedHarvest) - new Date()) / (1000 * 60 * 60 * 24)
                );
                const plantInfo = plantDatabase[plant.name];
                
                return (
                  <div key={plant.id} className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div>
                      <h4 className="font-medium text-orange-800">{plant.name}</h4>
                      <p className="text-sm text-orange-700">
                        {daysToHarvest > 0 
                          ? `${daysToHarvest} días para cosecha`
                          : plant.status === 'ready' 
                            ? '¡Lista para cosechar!'
                            : 'Tiempo de cosecha estimado pasado'
                        }
                      </p>
                      {plantInfo && (
                        <p className="text-xs text-orange-600 mt-1">
                          💧 {plantInfo.sunRequirement === 'full' ? 'Sol pleno' : 'Sombra parcial'} • 
                          🌱 {plantInfo.spaceNeeded} espacio(s)
                        </p>
                      )}
                    </div>
                    <Badge 
                      variant="outline" 
                      className="border-orange-300 text-orange-700"
                    >
                      {plant.status === 'ready' ? 'Cosechar' : 'Monitorear'}
                    </Badge>
                  </div>
                );
              })
            }
          </CardContent>
        </Card>
      )}

      {/* Dialog para configurar espacio */}
      <Dialog open={showSetupDialog} onOpenChange={setShowSetupDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configurar Mi Espacio</DialogTitle>
            <DialogDescription>
              Describe tu espacio para recibir recomendaciones personalizadas
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="spaceType">Tipo de espacio</Label>
              <Select value={gardenSetup.spaceType} onValueChange={(value) => 
                setGardenSetup(prev => ({ ...prev, spaceType: value }))
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="balcony">Balcón</SelectItem>
                  <SelectItem value="patio">Patio</SelectItem>
                  <SelectItem value="rooftop">Azotea</SelectItem>
                  <SelectItem value="window">Ventana</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="size">Tamaño aproximado</Label>
              <Input
                id="size"
                value={gardenSetup.size}
                onChange={(e) => setGardenSetup(prev => ({ ...prev, size: e.target.value }))}
                placeholder="ej: 2x3 metros"
              />
            </div>
            
            <div>
              <Label htmlFor="sunlight">Horas de sol directo</Label>
              <Select value={gardenSetup.sunlight} onValueChange={(value) => 
                setGardenSetup(prev => ({ ...prev, sunlight: value }))
              }>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2-4 horas">2-4 horas (Sombra parcial)</SelectItem>
                  <SelectItem value="4-6 horas">4-6 horas (Sol moderado)</SelectItem>
                  <SelectItem value="6-8 horas">6-8 horas (Pleno sol)</SelectItem>
                  <SelectItem value="8+ horas">8+ horas (Sol intenso)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="location">Ciudad/Zona</Label>
              <Input
                id="location"
                value={gardenSetup.location}
                onChange={(e) => setGardenSetup(prev => ({ ...prev, location: e.target.value }))}
                placeholder="ej: San Juan, Bayamón, Ponce"
              />
            </div>
            
            <Button onClick={() => {
              setShowSetupDialog(false);
              // Las sugerencias se actualizarán automáticamente gracias al useEffect
            }} className="w-full">
              <Save className="w-4 h-4 mr-2" />
              Guardar Configuración
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog para agregar planta */}
      <Dialog open={showAddPlantDialog} onOpenChange={setShowAddPlantDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Agregar Nueva Planta</DialogTitle>
            <DialogDescription>
              Registra una nueva planta en tu jardín
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="plantName">Nombre de la planta</Label>
              <Select value={newPlantForm.name} onValueChange={(value) => 
                setNewPlantForm(prev => ({ ...prev, name: value }))
              }>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una planta" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(plantDatabase).map(plant => (
                    <SelectItem key={plant} value={plant}>
                      {plant} - {plantDatabase[plant].prClimate === 'excellent' ? '🌟' : ''}
                      {plantDatabase[plant].prClimate === 'excellent' ? ' Excelente para PR' : ' Buena para PR'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {newPlantForm.name && plantDatabase[newPlantForm.name] && (
                <p className="text-xs text-gray-600 mt-1">
                  💡 {plantDatabase[newPlantForm.name].tips}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="plantedDate">Fecha de plantado</Label>
              <Input 
                id="plantedDate" 
                type="date" 
                value={newPlantForm.plantedDate}
                onChange={(e) => setNewPlantForm(prev => ({ ...prev, plantedDate: e.target.value }))}
              />
              {newPlantForm.name && newPlantForm.plantedDate && plantDatabase[newPlantForm.name] && (
                <p className="text-xs text-green-600 mt-1">
                  📅 Cosecha esperada: {new Date(
                    new Date(newPlantForm.plantedDate).getTime() + 
                    plantDatabase[newPlantForm.name].harvestTime * 24 * 60 * 60 * 1000
                  ).toLocaleDateString()}
                </p>
              )}
            </div>
            
            <div>
              <Label htmlFor="notes">Notas (opcional)</Label>
              <Textarea 
                id="notes" 
                placeholder="Observaciones sobre la planta..."
                rows={3}
                value={newPlantForm.notes}
                onChange={(e) => setNewPlantForm(prev => ({ ...prev, notes: e.target.value }))}
              />
            </div>
            
            <Button 
              onClick={addNewPlant} 
              className="w-full"
              disabled={!newPlantForm.name || !newPlantForm.plantedDate}
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Planta
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}