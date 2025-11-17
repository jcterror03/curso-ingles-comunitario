import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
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
            <Link href="/" className="text-white font-bold hover:underline">
              Contato
            </Link>
          </nav>
        </div>
      </header>

      {/* About Section */}
      <section className="bg-white my-6 mx-4 p-10 rounded-lg shadow-md fade-in">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">Sobre o Projeto</h2>
          <p className="text-lg mb-6 text-center">
            Nosso projeto oferece um curso de inglês comunitário, mostrando que iniciativas simples podem gerar impacto significativo. A meta é facilitar o aprendizado e promover inclusão social.
          </p>
          
          <img 
            src="/img/grupo.jpg" 
            alt="Grupo estudando inglês" 
            className="w-full max-w-2xl mx-auto rounded-lg mb-8"
          />

          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">Nossa Missão</h3>
            <p className="text-lg mb-6">
              Transformar a comunidade através do ensino de inglês de qualidade, acessível e inclusivo. Acreditamos que a educação é um direito fundamental e que todos merecem a oportunidade de aprender um novo idioma.
            </p>

            <h3 className="text-2xl font-bold text-blue-600 mb-4">Nossos Valores</h3>
            <ul className="text-lg space-y-3 mb-6">
              <li className="flex items-start">
                <span className="text-orange-500 font-bold mr-3">✓</span>
                <span><strong>Acessibilidade:</strong> Educação para todos, sem barreiras econômicas ou sociais</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 font-bold mr-3">✓</span>
                <span><strong>Inclusão:</strong> Valorizamos a diversidade e criamos espaços seguros para aprender</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 font-bold mr-3">✓</span>
                <span><strong>Qualidade:</strong> Metodologias eficazes e professores dedicados</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 font-bold mr-3">✓</span>
                <span><strong>Impacto Social:</strong> Transformando vidas através da educação</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-blue-600 mb-4">Por que Aprender Inglês?</h3>
            <p className="text-lg mb-6">
              O inglês é a língua global dos negócios, tecnologia e comunicação internacional. Aprender inglês abre portas para novas oportunidades de emprego, educação e conexões culturais. Nosso curso foi desenvolvido para tornar essa jornada acessível e eficaz para todos.
            </p>

            <div className="text-center">
              <Link href="/courses">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold text-lg">
                  Conheça Nossos Cursos
                </Button>
              </Link>
            </div>
          </div>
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
    </div>
  );
}
