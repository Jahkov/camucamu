import React, { useState } from 'react';
import { BookOpen, PenTool, User, Home, Search } from 'lucide-react';

const MinimalBlog = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "El arte de la simplicidad",
      excerpt: "Descubre cómo el minimalismo puede transformar tu vida diaria y tu forma de pensar.",
      content: "El minimalismo no es solo una tendencia de diseño, es una filosofía de vida. En un mundo sobrecargado de información y opciones, elegir la simplicidad puede ser revolucionario.\n\nCuando eliminamos lo innecesario, lo que queda tiene más espacio para brillar. Cada elemento cumple un propósito, cada palabra tiene peso.\n\nEl verdadero lujo no está en tener más, sino en necesitar menos. Esta es la esencia del minimalismo.",
      author: "Ana Martínez",
      date: "15 Dic 2025",
      readTime: "5 min",
      avatar: "AM"
    },
    {
      id: 2,
      title: "Diseño centrado en el usuario",
      excerpt: "Por qué poner al usuario en el centro de cada decisión de diseño marca la diferencia.",
      content: "El diseño no se trata de hacer cosas bonitas. Se trata de resolver problemas reales para personas reales.\n\nCada píxel, cada interacción, cada palabra debe servir al usuario. Cuando diseñamos con empatía, creamos experiencias que resuenan.\n\nLos mejores diseños son invisibles. Funcionan tan bien que ni siquiera los notas.",
      author: "Carlos Ruiz",
      date: "12 Dic 2025",
      readTime: "7 min",
      avatar: "CR"
    },
    {
      id: 3,
      title: "El poder de la tipografía",
      excerpt: "Cómo las fuentes que elegimos comunican mucho más que palabras.",
      content: "La tipografía es la voz visual de tu contenido. Una buena elección tipográfica puede hacer que un mensaje susurre o grite.\n\nLa legibilidad no es un accidente, es una elección consciente. Cada fuente tiene personalidad, contexto y propósito.\n\nEn el espacio entre las letras encontramos el ritmo, en el peso de las palabras encontramos la jerarquía.",
      author: "Laura Gómez",
      date: "10 Dic 2025",
      readTime: "6 min",
      avatar: "LG"
    }
  ]);

  const [newArticle, setNewArticle] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
  });

  const handlePublish = () => {
    if (newArticle.title && newArticle.excerpt && newArticle.content && newArticle.author) {
      const article = {
        id: articles.length + 1,
        ...newArticle,
        date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
        readTime: Math.ceil(newArticle.content.split(' ').length / 200) + ' min',
        avatar: newArticle.author.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      };
      setArticles([article, ...articles]);
      setNewArticle({ title: '', excerpt: '', content: '', author: '' });
      setCurrentView('home');
    }
  };

  const HomeView = () => (
    <div className="max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h1 className="text-5xl font-light mb-4 text-gray-900">Ideas que importan</h1>
        <p className="text-xl text-gray-600 font-light">Un espacio para compartir pensamientos profundos</p>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {articles.map(article => (
          <article 
            key={article.id} 
            className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-lg hover:border-gray-300 transition-all aspect-square flex flex-col"
            onClick={() => {
              setSelectedArticle(article);
              setCurrentView('article');
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-medium">
                {article.avatar}
              </div>
            </div>
            <h2 className="text-base font-light mb-2 text-gray-900 line-clamp-3 flex-1">{article.title}</h2>
            <p className="text-xs text-gray-500">{article.readTime}</p>
          </article>
        ))}
      </div>
    </div>
  );

  const ArticleView = () => (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => setCurrentView('home')}
        className="text-gray-600 hover:text-gray-900 mb-8 flex items-center gap-2 font-light"
      >
        ← Volver
      </button>
      
      <article>
        <h1 className="text-5xl font-light mb-6 text-gray-900 leading-tight">{selectedArticle.title}</h1>
        
        <div className="flex items-center gap-3 mb-12 pb-8 border-b border-gray-200">
          <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center font-medium">
            {selectedArticle.avatar}
          </div>
          <div>
            <p className="font-medium text-gray-900">{selectedArticle.author}</p>
            <p className="text-sm text-gray-500">{selectedArticle.date} · {selectedArticle.readTime}</p>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          {selectedArticle.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="text-xl text-gray-800 font-light leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );

  const EditorView = () => (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-light mb-8 text-gray-900">Escribe tu historia</h1>
      
      <div className="space-y-6">
        <input
          type="text"
          placeholder="Título de tu artículo"
          value={newArticle.title}
          onChange={(e) => setNewArticle({...newArticle, title: e.target.value})}
          className="w-full text-4xl font-light border-none outline-none placeholder-gray-300 text-gray-900"
        />
        
        <input
          type="text"
          placeholder="Resumen breve (aparecerá en el feed)"
          value={newArticle.excerpt}
          onChange={(e) => setNewArticle({...newArticle, excerpt: e.target.value})}
          className="w-full text-xl font-light border-none outline-none placeholder-gray-300 text-gray-600"
        />

        <input
          type="text"
          placeholder="Tu nombre"
          value={newArticle.author}
          onChange={(e) => setNewArticle({...newArticle, author: e.target.value})}
          className="w-full text-lg font-light border-b border-gray-200 pb-2 outline-none placeholder-gray-300 text-gray-900"
        />
        
        <textarea
          placeholder="Escribe tu contenido aquí... (usa doble salto de línea para separar párrafos)"
          value={newArticle.content}
          onChange={(e) => setNewArticle({...newArticle, content: e.target.value})}
          className="w-full min-h-96 text-xl font-light border-none outline-none placeholder-gray-300 text-gray-800 leading-relaxed resize-none"
        />
        
        <div className="flex gap-4 pt-8 border-t border-gray-200">
          <button
            onClick={handlePublish}
            className="px-8 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-light"
          >
            Publicar
          </button>
          <button
            onClick={() => {
              setNewArticle({ title: '', excerpt: '', content: '', author: '' });
              setCurrentView('home');
            }}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-full hover:border-gray-400 transition-colors font-light"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-700 bg-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-white" />
            <span className="text-2xl font-light text-white">CamuCamu</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCurrentView('home')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors font-light border ${
                currentView === 'home' ? 'bg-gray-700 text-white border-white' : 'text-gray-300 hover:text-white border-white'
              }`}
            >
              <Home className="w-4 h-4" />
              Inicio
            </button>
            <button
              onClick={() => setCurrentView('editor')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors font-light border ${
                currentView === 'editor' ? 'bg-white text-gray-900 border-white' : 'text-gray-300 hover:text-white border-white'
              }`}
            >
              <PenTool className="w-4 h-4" />
              Escribir
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-16">
        {currentView === 'home' && <HomeView />}
        {currentView === 'article' && <ArticleView />}
        {currentView === 'editor' && <EditorView />}
      </main>

      <footer className="border-t border-gray-200 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 font-light">
          <p>Un espacio para compartir ideas · 2025</p>
        </div>
      </footer>
    </div>
  );
};

export default MinimalBlog;