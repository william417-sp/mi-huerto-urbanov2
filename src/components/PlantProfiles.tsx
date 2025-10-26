import React, { useState } from 'react';
import { Search, Sun, Droplets, Clock, Thermometer } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PlantProfiles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const plants = [
    {
      id: 1,
      name: 'Ají Dulce',
      scientificName: 'Capsicum chinense',
      category: 'vegetables',
      difficulty: 'Fácil',
      sunlight: 'Pleno sol',
      water: 'Moderado',
      harvestTime: '60-90 días',
      temperature: '20-30°C',
      description: 'Ají tradicional puertorriqueño, perfecto para sofrito. Resistente al calor tropical.',
      care: ['Riego regular pero sin encharcamiento', 'Fertilizar cada 2 semanas', 'Proteger de vientos fuertes'],
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400'
    },
    {
      id: 2,
      name: 'Recao (Culantro)',
      scientificName: 'Eryngium foetidum',
      category: 'herbs',
      difficulty: 'Muy Fácil',
      sunlight: 'Sol parcial',
      water: 'Alto',
      harvestTime: '45-60 días',
      temperature: '18-28°C',
      description: 'Hierba esencial en la cocina puertorriqueña. Prefiere sombra parcial y suelo húmedo.',
      care: ['Mantener suelo húmedo', 'Sombra en horas más calurosas', 'Cortar flores para prolongar hojas'],
      image: 'https://images.unsplash.com/photo-1628374704923-98b2a7ad37b8?w=400'
    },
    {
      id: 3,
      name: 'Gandules',
      scientificName: 'Cajanus cajan',
      category: 'legumes',
      difficulty: 'Moderado',
      sunlight: 'Pleno sol',
      water: 'Bajo-Moderado',
      harvestTime: '150-200 días',
      temperature: '20-35°C',
      description: 'Legumbre tradicional de Puerto Rico. Resistente a sequías y mejora el suelo.',
      care: ['Poca agua una vez establecido', 'Soporte para plantas altas', 'Cosechar vainas verdes'],
      image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400'
    },
    {
      id: 4,
      name: 'Tomate Cherry',
      scientificName: 'Solanum lycopersicum',
      category: 'vegetables',
      difficulty: 'Moderado',
      sunlight: 'Pleno sol',
      water: 'Moderado',
      harvestTime: '65-80 días',
      temperature: '18-25°C',
      description: 'Variedad adaptada al trópico. Perfecta para contenedores en balcones.',
      care: ['Tutor para soporte', 'Riego constante', 'Podar brotes laterales'],
      image: 'https://images.unsplash.com/photo-1592841200221-4e2f2d7e1199?w=400'
    },
    {
      id: 5,
      name: 'Albahaca Tropical',
      scientificName: 'Ocimum basilicum',
      category: 'herbs',
      difficulty: 'Fácil',
      sunlight: 'Sol parcial',
      water: 'Moderado',
      harvestTime: '30-45 días',
      temperature: '20-30°C',
      description: 'Variedad resistente al calor tropical. Excelente para pestos y tés.',
      care: ['Pellizcar flores para mantener hojas', 'Riego por la mañana', 'Cosechar frecuentemente'],
      image: 'https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=400'
    },
    {
      id: 6,
      name: 'Yautía',
      scientificName: 'Xanthosoma sagittifolium',
      category: 'tubers',
      difficulty: 'Fácil',
      sunlight: 'Sombra parcial',
      water: 'Alto',
      harvestTime: '8-12 meses',
      temperature: '22-30°C',
      description: 'Tubérculo tradicional puertorriqueño. Hojas también comestibles.',
      care: ['Suelo bien drenado pero húmedo', 'Sombra en horas intensas', 'Fertilizar mensualmente'],
      image: 'https://images.unsplash.com/photo-1624847819928-af8b315e4c4a?w=400'
    }
  ];

  const categories = [
    { id: 'all', name: 'Todas' },
    { id: 'herbs', name: 'Hierbas' },
    { id: 'vegetables', name: 'Vegetales' },
    { id: 'legumes', name: 'Legumbres' },
    { id: 'tubers', name: 'Tubérculos' }
  ];

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || plant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h1 className="text-2xl text-green-800 mb-2">Plantas de Puerto Rico</h1>
        <p className="text-gray-600">Enciclopedia adaptada al clima tropical</p>
      </div>

      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar plantas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Categorías */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Badge
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            className={`cursor-pointer whitespace-nowrap ${
              selectedCategory === category.id ? 'bg-green-600 hover:bg-green-700' : ''
            }`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </Badge>
        ))}
      </div>

      {/* Lista de plantas */}
      <div className="space-y-4">
        {filteredPlants.map((plant) => (
          <Card key={plant.id} className="overflow-hidden">
            <div className="relative h-48">
              <ImageWithFallback
                src={plant.image}
                alt={plant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2">
                <Badge className="bg-green-600">
                  {plant.difficulty}
                </Badge>
              </div>
            </div>
            
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{plant.name}</span>
              </CardTitle>
              <CardDescription className="italic">
                {plant.scientificName}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{plant.description}</p>
              
              <Tabs defaultValue="requirements" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="requirements">Cuidados</TabsTrigger>
                  <TabsTrigger value="tips">Consejos</TabsTrigger>
                </TabsList>
                
                <TabsContent value="requirements" className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Sun className="w-4 h-4 text-yellow-500" />
                      <span>{plant.sunlight}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span>{plant.water}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-500" />
                      <span>{plant.harvestTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span>{plant.temperature}</span>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="tips" className="space-y-2">
                  <ul className="text-sm space-y-1">
                    {plant.care.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-600 text-xs mt-1">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlants.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No se encontraron plantas con esos criterios</p>
        </div>
      )}
    </div>
  );
}