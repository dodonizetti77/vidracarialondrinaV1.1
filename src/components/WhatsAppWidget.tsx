import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppContact {
  name: string;
  status: string;
  number: string;
}

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts: WhatsAppContact[] = [
    { name: 'Karina', status: 'Online', number: '554333398958' },
    { name: 'Analu', status: 'Online', number: '5543999227490' }
  ];

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50">
        {isOpen && (
          <div className="mb-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up border-2 border-gray-200 w-80" role="region" aria-label="Suporte via WhatsApp">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Fechar chat de suporte"
                title="Fechar"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Oi!</h3>
                  <p className="text-white/90 text-sm">Converse com um de nossos vendedores!</p>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {contacts.map((contact, index) => (
                <a
                  key={index}
                  href={`https://wa.me/${contact.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-gray-50 hover:bg-green-50 rounded-xl transition-all duration-300 group border border-gray-200 hover:border-green-300"
                  aria-label={`Conversar com ${contact.name} via WhatsApp`}
                  title={`Enviar mensagem para ${contact.name}`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {contact.name[0]}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-gray-500">Vendas - <span className="text-green-600 font-semibold">{contact.status}</span></p>
                    </div>
                    <p className="font-bold text-gray-800 text-base">{contact.name}</p>
                  </div>
                </a>
              ))}

              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Use este recurso para bater um papo com nossos vendedores.
                </p>
              </div>
            </div>

            <div className="bg-green-500 px-4 py-3 flex items-center justify-center space-x-2">
              <MessageCircle className="w-5 h-5 text-white" />
              <span className="text-white font-semibold">Fale conosco no WhatsApp</span>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full shadow-2xl hover:shadow-3xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 animate-pulse"
          aria-label="WhatsApp"
        >
          {isOpen ? (
            <X className="w-8 h-8 text-white" />
          ) : (
            <MessageCircle className="w-8 h-8 text-white" />
          )}
        </button>
      </div>
    </>
  );
}
