import React, { useState } from 'react';
import { Calendar, Clock, Droplets, Scissors, Bug, Plus, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

interface CareCalendarProps {
  user: any;
}

export function CareCalendar({ user }: CareCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [completedTasks, setCompletedTasks] = useState(new Set());

  const tasks = [
    {
      id: 1,
      type: 'water',
      plant: 'Ají Dulce',
      title: 'Regar plantas',
      time: '7:00 AM',
      description: 'Riego matutino para evitar evaporación',
      recurring: 'Diario',
      priority: 'high'
    },
    {
      id: 2,
      type: 'inspect',
      plant: 'Tomate Cherry',
      title: 'Revisar por plagas',
      time: '6:00 PM',
      description: 'Inspeccionar hojas y tallos',
      recurring: 'Cada 3 días',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'fertilize',
      plant: 'Recao',
      title: 'Fertilizar',
      time: '8:00 AM',
      description: 'Fertilizante orgánico líquido',
      recurring: 'Semanal',
      priority: 'medium'
    },
    {
      id: 4,
      type: 'prune',
      plant: 'Albahaca',
      title: 'Podar flores',
      time: 'Todo el día',
      description: 'Pellizcar flores para mantener hojas tiernas',
      recurring: 'Según necesidad',
      priority: 'low'
    },
    {
      id: 5,
      type: 'water',
      plant: 'Yautía',
      title: 'Riego profundo',
      time: '6:00 PM',
      description: 'Riego abundante para mantener humedad',
      recurring: 'Cada 2 días',
      priority: 'high'
    }
  ];

  const upcomingTasks = [
    {
      date: 'Mañana',
      task: 'Trasplantar cilantro a maceta más grande',
      plant: 'Cilantro'
    },
    {
      date: 'En 3 días',
      task: 'Cosechar recao para el sofrito',
      plant: 'Recao'
    },
    {
      date: 'Próxima semana',
      task: 'Plantar gandules en temporada',
      plant: 'Gandules'
    }
  ];

  const taskIcons = {
    water: Droplets,
    inspect: Bug,
    fertilize: Plus,
    prune: Scissors
  };

  const taskColors = {
    water: 'text-blue-500',
    inspect: 'text-orange-500',
    fertilize: 'text-green-500',
    prune: 'text-purple-500'
  };

  const priorityColors = {
    high: 'border-l-red-500 bg-red-50',
    medium: 'border-l-yellow-500 bg-yellow-50',
    low: 'border-l-green-500 bg-green-50'
  };

  const toggleTaskCompletion = (taskId: number) => {
    const newCompleted = new Set(completedTasks);
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    setCompletedTasks(newCompleted);
  };

  const completedToday = tasks.filter(task => completedTasks.has(task.id)).length;
  const totalToday = tasks.length;

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <h1 className="text-2xl text-green-800 mb-2">Calendario de Cuidado</h1>
        <p className="text-gray-600">Recordatorios inteligentes para tu jardín</p>
      </div>

      {/* Progreso del día */}
      <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg">Progreso de Hoy</h3>
            <div className="text-2xl">{completedToday}/{totalToday}</div>
          </div>
          <div className="w-full bg-green-400 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedToday / totalToday) * 100}%` }}
            />
          </div>
          <p className="text-green-100 text-sm mt-2">
            {completedToday === totalToday 
              ? '¡Excelente! Todas las tareas completadas' 
              : `${totalToday - completedToday} tareas pendientes`
            }
          </p>
        </CardContent>
      </Card>

      {/* Tareas de hoy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-600" />
            Tareas de Hoy
          </CardTitle>
          <CardDescription>
            {new Date().toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {tasks.map((task) => {
            const Icon = taskIcons[task.type];
            const isCompleted = completedTasks.has(task.id);
            
            return (
              <div 
                key={task.id} 
                className={`p-3 border-l-4 rounded-lg transition-all ${
                  priorityColors[task.priority]
                } ${isCompleted ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={isCompleted}
                    onCheckedChange={() => toggleTaskCompletion(task.id)}
                    className="mt-1"
                  />
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className={`w-4 h-4 ${taskColors[task.type]}`} />
                      <h4 className={`font-medium ${isCompleted ? 'line-through' : ''}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-gray-600 ml-auto">
                        <Clock className="w-3 h-3" />
                        {task.time}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                    
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {task.plant}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {task.recurring}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Próximas tareas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Próximas Tareas
          </CardTitle>
          <CardDescription>Planificación a futuro</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingTasks.map((task, index) => (
            <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className="text-blue-700 border-blue-300">
                  {task.date}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {task.plant}
                </Badge>
              </div>
              <p className="text-sm text-blue-800">{task.task}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Resumen semanal */}
      <Card>
        <CardHeader>
          <CardTitle>Resumen de la Semana</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-green-50 rounded-lg">
              <div className="text-2xl text-green-600 mb-1">85%</div>
              <p className="text-xs text-green-800">Tareas completadas</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl text-blue-600 mb-1">28</div>
              <p className="text-xs text-blue-800">Plantas regadas</p>
            </div>
          </div>
          
          <div className="text-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              💡 <strong>Consejo:</strong> Las plantas en Puerto Rico necesitan más agua 
              durante la temporada seca (enero-abril)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Configuración de recordatorios */}
      <Card>
        <CardHeader>
          <CardTitle>Recordatorios</CardTitle>
          <CardDescription>Ajusta cuándo quieres recibir notificaciones</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Recordatorios matutinos</span>
            <Checkbox defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Recordatorios vespertinos</span>
            <Checkbox defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Alertas de clima</span>
            <Checkbox defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Consejos semanales</span>
            <Checkbox />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}