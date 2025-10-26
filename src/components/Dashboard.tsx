import React from 'react';
import { Leaf, Calendar, Camera, Users, Sun, Droplets, Thermometer } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DashboardProps {
  user: any;
}

export function Dashboard({ user }: DashboardProps) {
  const weatherData = {
    temperature: 28,
    humidity: 75,
    uvIndex: 8,
    condition: 'Soleado'
  };

  const gardenProgress = {
    plantsGrowing: 8,
    totalPlants: 12,
    tasksCompleted: 15,
    totalTasks: 20
  };

  const upcomingTasks = [
    { id: 1, task: 'Regar tomates cherry', time: '9:00 AM', plant: 'Tomates' },
    { id: 2, task: 'Revisar pimientos por plagas', time: '11:00 AM', plant: 'Pimientos' },
    { id: 3, task: 'Fertilizar cilantro', time: '4:00 PM', plant: 'Cilantro' }
  ];

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      {/* Saludo personalizado */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl mb-2">¡Hola, {user.name}!</h1>
        <p className="text-green-100">Bienvenido a tu huerto urbano</p>
        <div className="mt-4">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1649881016708-f4d57e429cf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGdhcmRlbiUyMHB1ZXJ0byUyMHJpY28lMjBwbGFudHN8ZW58MXx8fHwxNzU2OTI2NDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Jardín tropical"
            className="w-full h-32 object-cover rounded-lg opacity-20"
          />
        </div>
      </div>

      {/* Clima de Puerto Rico */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-yellow-500" />
            Clima en Puerto Rico
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <Thermometer className="w-6 h-6 mx-auto mb-2 text-orange-500" />
              <p className="text-2xl">{weatherData.temperature}°C</p>
              <p className="text-sm text-gray-600">Temperatura</p>
            </div>
            <div>
              <Droplets className="w-6 h-6 mx-auto mb-2 text-blue-500" />
              <p className="text-2xl">{weatherData.humidity}%</p>
              <p className="text-sm text-gray-600">Humedad</p>
            </div>
            <div>
              <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
              <p className="text-2xl">{weatherData.uvIndex}</p>
              <p className="text-sm text-gray-600">UV Index</p>
            </div>
          </div>
          <p className="text-center mt-4 text-green-600">
            ¡Perfecto para el jardín hoy!
          </p>
        </CardContent>
      </Card>

      {/* Progreso del jardín */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-green-500" />
            Tu Jardín
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span>Plantas creciendo</span>
              <span>{gardenProgress.plantsGrowing}/{gardenProgress.totalPlants}</span>
            </div>
            <Progress value={(gardenProgress.plantsGrowing / gardenProgress.totalPlants) * 100} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span>Tareas completadas</span>
              <span>{gardenProgress.tasksCompleted}/{gardenProgress.totalTasks}</span>
            </div>
            <Progress value={(gardenProgress.tasksCompleted / gardenProgress.totalTasks) * 100} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Tareas del día */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Tareas de Hoy
          </CardTitle>
          <CardDescription>No olvides cuidar tus plantas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm">{task.task}</p>
                  <p className="text-xs text-gray-600">{task.plant}</p>
                </div>
                <span className="text-xs text-green-600">{task.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Accesos rápidos */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
          <CardContent className="p-4 text-center">
            <Camera className="w-8 h-8 mx-auto mb-2 text-orange-500" />
            <p className="text-sm">Identificar Plaga</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 mx-auto mb-2 text-purple-500" />
            <p className="text-sm">Comunidad</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}