import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const nome = formData.get("nome");
    const email = formData.get("email");
    const mensagem = formData.get("mensagem");
    
    alert(`Obrigado, ${nome}! Recebemos sua mensagem. Entraremos em contato em breve.`);
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="text-center mb-4">
            <img 
              src="/img/logo.png" 
              alt="Logo Curso de Inglês" 
              className="w-24 h-24 rounded-full mx-auto mb-2"
            />
            <h1 className="text-4xl font-bold">Curso de Inglês Comunitário</h1>
          </div>
          
          {/* Navigation */}
          <nav className="flex justify-center gap-6 flex-wrap">
            <Link href="/" className="text-white font-bold hover:underline">
              Home
            </Link>
            <Link href="/about" className="text-white font-bold hover:underline">
              Sobre
            </Link>
            <Link href="/courses" className="text-white font-bold hover:underline">
              Cursos
            </Link>
            <button 
              onClick={() => handleScroll("contato")}
              className="text-white font-bold hover:underline"
            >
              Contato
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-100 py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ações simples, grande impacto!</h2>
          <p className="text-xl mb-6">Transformando a comunidade por meio do ensino de inglês acessível.</p>
          <Link href="/courses">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-lg">
              Inscreva-se Agora
            </Button>
          </Link>
          
          <img 
            src="/img/crianca.jpg" 
            alt="Criança estudando inglês" 
            className="mt-8 w-full max-w-2xl mx-auto rounded-lg"
          />
        </div>
      </section>

      {/* Futuro Section */}
      <section className="bg-white my-6 mx-4 p-10 rounded-lg shadow-md fade-in">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Perspectivas Futuras</h2>
          <p className="text-lg">
            Ampliar cursos, integrar plataformas digitais e transformar o projeto em pesquisa aplicada para identificar metodologias mais eficazes no ensino de inglês comunitário.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="bg-white my-6 mx-4 p-10 rounded-lg shadow-md fade-in">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">Contato</h2>
          <form onSubmit={handleFormSubmit} className="max-w-md mx-auto space-y-4">
            <div>
              <label htmlFor="nome" className="block font-bold mb-2">Nome:</label>
              <input 
                type="text" 
                id="nome" 
                name="nome" 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-bold mb-2">E-mail:</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label htmlFor="mensagem" className="block font-bold mb-2">Mensagem:</label>
              <textarea 
                id="mensagem" 
                name="mensagem" 
                rows={5}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-full">
              Enviar
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4">
        <div className="container mx-auto">
          <p>© 2025 Curso de Inglês Comunitário. Todos os direitos reservados.</p>
        </div>
      </footer>

      <style>{`
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeIn 1s ease-out forwards;
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <script>{`
        const faders = document.querySelectorAll('.fade-in');
        const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
        const appearOnScroll = new IntersectionObserver(function(entries, observer){
          entries.forEach(entry => {
            if(!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
          });
        }, appearOptions);

        faders.forEach(fader => appearOnScroll.observe(fader));
      `}</script>
    </div>
  );
}
