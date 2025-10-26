import React, { useState } from 'react';
import { ArrowLeft, Send, Image, MoreVertical } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ChatProps {
  chat: any;
  onBack: () => void;
  currentUser: any;
}

export function Chat({ chat, onBack, currentUser }: ChatProps) {
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hola! Vi tu post sobre los tomates cherry y me gustaría saber más sobre cómo los cuidas.',
      sender: currentUser.name,
      timestamp: '10:30 AM',
      isOwn: true
    },
    {
      id: 2,
      text: '¡Hola! Claro, con mucho gusto te ayudo. ¿Qué específicamente te interesa saber?',
      sender: chat.user.name,
      timestamp: '10:35 AM',
      isOwn: false
    },
    {
      id: 3,
      text: 'Principalmente sobre el riego y si has tenido problemas con plagas en el balcón.',
      sender: currentUser.name,
      timestamp: '10:37 AM',
      isOwn: true
    },
    {
      id: 4,
      text: 'Perfecto! Te cuento que los riego cada mañana temprano, antes de las 8 AM para evitar la evaporación. Y sí, he tenido algunos áfidos pero los controlo con agua jabonosa.',
      sender: chat.user.name,
      timestamp: '10:40 AM',
      isOwn: false
    },
    {
      id: 5,
      text: '¿Podrías compartir la receta del agua jabonosa? Me sería muy útil.',
      sender: currentUser.name,
      timestamp: '10:42 AM',
      isOwn: true
    }
  ]);

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        text: newMessage,
        sender: currentUser.name,
        timestamp: new Date().toLocaleTimeString('es-ES', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        isOwn: true
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header del chat */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          
          <Avatar>
            <AvatarFallback className="bg-green-100 text-green-700">
              {chat.user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-medium">{chat.user.name}</h3>
            <p className="text-sm text-gray-600">{chat.user.location}</p>
          </div>
          
          <Button variant="ghost" size="sm">
            <MoreVertical className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-md mx-auto w-full">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs ${message.isOwn ? 'order-2' : 'order-1'}`}>
              {!message.isOwn && (
                <div className="flex items-center gap-2 mb-1">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">
                      {message.sender.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-gray-600">{message.sender}</span>
                </div>
              )}
              
              <div
                className={`p-3 rounded-lg ${
                  message.isOwn
                    ? 'bg-green-600 text-white'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
              
              <p className={`text-xs text-gray-500 mt-1 ${
                message.isOwn ? 'text-right' : 'text-left'
              }`}>
                {message.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input para nuevo mensaje */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center gap-2 max-w-md mx-auto">
          <Button variant="ghost" size="sm">
            <Image className="w-4 h-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              placeholder="Escribe un mensaje..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-12"
            />
            <Button
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
              onClick={sendMessage}
              disabled={!newMessage.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Sugerencias de respuesta rápida */}
      <div className="bg-gray-100 p-4">
        <div className="max-w-md mx-auto">
          <p className="text-xs text-gray-600 mb-2">Respuestas rápidas:</p>
          <div className="flex gap-2 overflow-x-auto">
            {[
              '¡Gracias por la ayuda!',
              '¿Tienes más consejos?',
              '¿Podemos intercambiar semillas?'
            ].map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setNewMessage(suggestion)}
                className="flex-shrink-0 px-3 py-1 text-xs bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}