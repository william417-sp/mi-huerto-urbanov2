import React, { useState } from 'react';
import { MessageCircle, Heart, Share, Plus, Image, Send, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CommunityProps {
  user: any;
  onOpenChat: (chat: any) => void;
}

export function Community({ user, onOpenChat }: CommunityProps) {
  const [newPost, setNewPost] = useState('');
  const [showNewPostDialog, setShowNewPostDialog] = useState(false);

  const posts = [
    {
      id: 1,
      user: {
        name: 'María González',
        avatar: null,
        location: 'San Juan'
      },
      content: '¡Mi primer tomate cherry del balcón! 🍅 Después de 3 meses finalmente está listo. ¿Alguien sabe si es normal que tenga estas manchitas?',
      image: 'https://images.unsplash.com/photo-1592841200221-4e2f2d7e1199?w=400',
      timestamp: 'Hace 2 horas',
      likes: 12,
      comments: 8,
      tags: ['tomate', 'balcón', 'principiante']
    },
    {
      id: 2,
      user: {
        name: 'Carlos Rivera',
        avatar: null,
        location: 'Bayamón'
      },
      content: 'Intercambio de semillas este fin de semana en el Mercado de Río Piedras. Tengo gandules, cilantro y ají dulce. ¿Quién se apunta?',
      image: null,
      timestamp: 'Hace 5 horas',
      likes: 24,
      comments: 15,
      tags: ['intercambio', 'semillas', 'evento']
    },
    {
      id: 3,
      user: {
        name: 'Ana Martínez',
        avatar: null,
        location: 'Caguas'
      },
      content: 'Mi jardín de hierbas después de 6 meses. El recao se ha vuelto gigante y la albahaca no para de crecer. Tips: riego temprano y mucha paciencia 🌿',
      image: 'https://images.unsplash.com/photo-1628374704923-98b2a7ad37b8?w=400',
      timestamp: 'Hace 1 día',
      likes: 31,
      comments: 12,
      tags: ['hierbas', 'recao', 'consejos']
    },
    {
      id: 4,
      user: {
        name: 'Luis Pagán',
        avatar: null,
        location: 'Ponce'
      },
      content: '¿Dónde consiguen buena composta en el área sur? He estado haciendo la mía pero necesito más cantidad para expandir el huerto.',
      image: null,
      timestamp: 'Hace 2 días',
      likes: 8,
      comments: 18,
      tags: ['composta', 'ponce', 'ayuda']
    }
  ];

  const trendingTopics = [
    { tag: 'temporada-siembra', posts: 45 },
    { tag: 'intercambio-semillas', posts: 32 },
    { tag: 'plagas-comunes', posts: 28 },
    { tag: 'recetas-cosecha', posts: 24 },
    { tag: 'principiantes', posts: 19 }
  ];

  const openChat = (postUser) => {
    const chat = {
      id: `chat-${postUser.name.replace(' ', '-').toLowerCase()}`,
      user: postUser,
      lastMessage: `Hola! Vi tu post y me gustaría saber más...`,
      timestamp: 'Ahora'
    };
    onOpenChat(chat);
  };

  return (
    <div className="p-4 space-y-6 max-w-md mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-green-800">Comunidad</h1>
          <p className="text-gray-600">Conecta con jardineros de PR</p>
        </div>
        <Button onClick={() => setShowNewPostDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Publicar
        </Button>
      </div>

      {/* Estadísticas de la comunidad */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl text-green-600 mb-1">1,234</div>
              <p className="text-xs text-gray-600">Jardineros</p>
            </div>
            <div>
              <div className="text-2xl text-blue-600 mb-1">856</div>
              <p className="text-xs text-gray-600">Posts</p>
            </div>
            <div>
              <div className="text-2xl text-purple-600 mb-1">342</div>
              <p className="text-xs text-gray-600">Intercambios</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tendencias */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="w-5 h-5 text-orange-500" />
            Tendencias
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {trendingTopics.map((topic) => (
              <Badge 
                key={topic.tag} 
                variant="outline" 
                className="cursor-pointer hover:bg-green-50"
              >
                #{topic.tag} ({topic.posts})
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Posts de la comunidad */}
      <div className="space-y-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-green-100 text-green-700">
                    {post.user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{post.user.name}</h4>
                    <Badge variant="outline" className="text-xs">
                      {post.user.location}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{post.timestamp}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => openChat(post.user)}
                >
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <p className="text-sm">{post.content}</p>
              
              {post.image && (
                <ImageWithFallback
                  src={post.image}
                  alt="Post image"
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}
              
              {post.tags && (
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              )}
              
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                </div>
                <button className="flex items-center gap-1 text-gray-600 hover:text-green-500 transition-colors">
                  <Share className="w-4 h-4" />
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Dialog para nueva publicación */}
      <Dialog open={showNewPostDialog} onOpenChange={setShowNewPostDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nueva Publicación</DialogTitle>
            <DialogDescription>
              Comparte tu experiencia con la comunidad
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-green-100 text-green-700">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-gray-600">Publicando en la comunidad</p>
              </div>
            </div>
            
            <Textarea
              placeholder="¿Qué está pasando en tu jardín?"
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={4}
            />
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Image className="w-4 h-4 mr-2" />
                Agregar Foto
              </Button>
              <Input 
                type="text" 
                placeholder="Agregar tags (#tomate #ayuda)"
                className="flex-1"
              />
            </div>
            
            <div className="flex gap-2">
              <Button 
                onClick={() => setShowNewPostDialog(false)}
                variant="outline"
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button 
                onClick={() => {
                  setShowNewPostDialog(false);
                  setNewPost('');
                }}
                className="flex-1"
              >
                <Send className="w-4 h-4 mr-2" />
                Publicar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Consejo comunitario */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Tip Comunitario</h4>
              <p className="text-sm text-blue-700">
                ¡Únete a los intercambios de semillas! Es una excelente forma de 
                obtener variedades locales y conocer otros jardineros.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}