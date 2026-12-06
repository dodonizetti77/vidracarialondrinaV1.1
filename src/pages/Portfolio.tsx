import { otimizada } from '../imagem';
import { useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos os Projetos' },
    { id: 'box', label: 'Box para Banheiro' },
    { id: 'mirrors', label: 'Espelhos' },
    { id: 'facades', label: 'Fachadas' },
    { id: 'doors', label: 'Portas' },
    { id: 'others', label: 'Outros' }
  ];

  const projects = [
    {
      category: 'box',
      title: 'Box de Banheiro Premium',
      description: 'Box de vidro temperado com perfil cromado',
      image: 'https://i.postimg.cc/MpJRMg4R/servicos-box-para-banheiro.png'
    },
    {
      category: 'mirrors',
      title: 'Espelho Decorativo',
      description: 'Espelho com lapidação e bisotê',
      image: 'https://i.postimg.cc/fR7dxBny/servicos-espelho.png'
    },
    {
      category: 'others',
      title: 'Guarda-Corpo em Vidro',
      description: 'Guarda-corpo em vidro temperado para escadas',
      image: 'https://i.postimg.cc/9QP9GJ5r/servicos-guarda-corpo.png'
    },
    {
      category: 'doors',
      title: 'Janelas de Vidro Modernas',
      description: 'Janelas de vidro temperado para residências',
      image: 'https://i.postimg.cc/y8hRFv4W/Vidracaria-Londrina-janelas.png'
    },
    {
      category: 'facades',
      title: 'Fachada de Vidro Comercial',
      description: 'Fachada em vidro temperado com pele de vidro',
      image: 'https://i.postimg.cc/L8FfYG7g/pele-de-vidro-vidracaria-londrina.png'
    },
    {
      category: 'others',
      title: 'Escada de Vidro',
      description: 'Escada de vidro temperado para ambientes sofisticados',
      image: 'https://i.postimg.cc/cLGYgPjg/escada-de-vidro-Vidracaria-Londrina.png'
    }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="pt-24 pb-16">
      <div className="bg-gradient-to-br from-navy-700 to-navy-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-6">
            <Camera className="w-5 h-5" />
            <span className="font-semibold">Nossos Trabalhos</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Portfólio de Projetos
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100 max-w-3xl mx-auto">
            Conheça alguns dos projetos executados com excelência pela Vitral Vidros
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={otimizada(project.image, 828)}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-4">
                    <ZoomIn className="w-8 h-8 text-primary-600" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-primary-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <Camera className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">Nenhum projeto encontrado nesta categoria</p>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Seu Projeto Pode Ser o Próximo
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Entre em contato e transforme seu ambiente com a qualidade Vitral Vidros
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5543999227490"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Solicitar Orçamento via WhatsApp
              </a>
              <a
                href="tel:+554333398958"
                className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Ligar: (43) 3339-8958
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-br from-primary-600 to-navy-700 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mais de 5.000 Projetos Executados
          </h2>
          <p className="text-xl text-cyan-100 mb-6">
            Cada projeto é único e recebe toda nossa atenção e dedicação
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div>
              <div className="text-5xl font-bold mb-2">98%</div>
              <p className="text-cyan-100">Clientes Satisfeitos</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">20+</div>
              <p className="text-cyan-100">Anos de Experiência</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">5000+</div>
              <p className="text-cyan-100">Projetos Concluídos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}