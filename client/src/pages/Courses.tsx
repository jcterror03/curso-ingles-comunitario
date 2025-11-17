import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Courses() {
  const courses = [
    {
      id: 1,
      title: "Nível Básico",
      description: "Aprenda o essencial do inglês: vocabulário, gramática básica e conversação simples.",
      duration: "12 semanas",
      schedule: "Terças e Quintas - 19h às 21h",
      level: "Iniciante",
      price: "Gratuito"
    },
    {
      id: 2,
      title: "Nível Intermediário",
      description: "Aprofunde seus conhecimentos com conversação mais complexa e expressões idiomáticas.",
      duration: "12 semanas",
      schedule: "Segundas e Quartas - 19h às 21h",
      level: "Intermediário",
      price: "Gratuito (em breve)"
    },
    {
      id: 3,
      title: "Inglês para Entrevistas",
      description: "Prepare-se para entrevistas de emprego em inglês com prática e dicas práticas.",
      duration: "6 semanas",
      schedule: "Sábados - 10h às 12h",
      level: "Intermediário+",
      price: "Gratuito"
    },
    {
      id: 4,
      title: "Inglês para Negócios",
      description: "Desenvolva habilidades de comunicação profissional e vocabulário de negócios.",
      duration: "8 semanas",
      schedule: "Sextas - 18h às 20h",
      level: "Intermediário+",
      price: "Gratuito"
    }
  ];

  const handleEnroll = (courseName: string) => {
    alert(`Você se inscreveu em: ${courseName}\n\nEntraremos em contato em breve com mais informações!`);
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
            <Link href="/" className="text-white font-bold hover:underline">
              Contato
            </Link>
          </nav>
        </div>
      </header>

      {/* Courses Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-blue-600 mb-4">Cursos Oferecidos</h2>
          <p className="text-center text-lg mb-12 text-gray-700">
            Escolha o curso que melhor se adequa ao seu nível e objetivos
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course) => (
              <div 
                key={course.id}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow fade-in"
              >
                <div className="mb-4">
                  <span className="inline-block bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    {course.level}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-blue-600 mb-3">{course.title}</h3>
                
                <p className="text-gray-700 mb-4">{course.description}</p>

                <div className="space-y-2 mb-6 text-sm text-gray-600">
                  <p><strong>Duração:</strong> {course.duration}</p>
                  <p><strong>Horário:</strong> {course.schedule}</p>
                  <p><strong>Preço:</strong> <span className="text-green-600 font-bold">{course.price}</span></p>
                </div>

                <Button 
                  onClick={() => handleEnroll(course.title)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-full"
                >
                  Inscrever-se
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white p-8 rounded-lg shadow-md fade-in">
            <h3 className="text-2xl font-bold text-blue-600 mb-4 text-center">Por que escolher nossos cursos?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <span className="text-orange-500 text-2xl mr-4">🎯</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">Metodologia Eficaz</h4>
                  <p className="text-gray-700">Utilizamos técnicas comprovadas de ensino de idiomas com foco em conversação prática.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-orange-500 text-2xl mr-4">👨‍🏫</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">Professores Dedicados</h4>
                  <p className="text-gray-700">Nossos instrutores são experientes e apaixonados por ensinar inglês de forma acessível.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-orange-500 text-2xl mr-4">💰</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">Totalmente Gratuito</h4>
                  <p className="text-gray-700">Acreditamos que educação é um direito. Todos os cursos são completamente gratuitos.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-orange-500 text-2xl mr-4">🤝</span>
                <div>
                  <h4 className="font-bold text-lg mb-2">Comunidade Acolhedora</h4>
                  <p className="text-gray-700">Faça parte de uma comunidade inclusiva onde todos se apoiam no aprendizado.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-lg">
                Voltar à Home
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-12">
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
