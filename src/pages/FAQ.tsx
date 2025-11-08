import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const FAQ = () => {
  const whatsappLink = "https://wa.me/5561991970287?text=Ol%C3%A1!%20Conheci%20a%20Eco%20C%C3%BApula%20pelo%20site%20e%20tenho%20interesse%20nos%20domos%20geod%C3%A9sicos.%20Poderiam%20me%20enviar%20mais%20informa%C3%A7%C3%B5es%20e%20um%20or%C3%A7amento%20personalizado%3F";
  const [openItem, setOpenItem] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quanto custa um domo?",
      answer: "O investimento varia conforme modelo, acabamento e personalização. Domos básicos têm custo inicial menor que construções convencionais equivalentes. Entre em contato para receber uma proposta específica para seu projeto."
    },
    {
      question: "Qual a resistência dos domos a ventos?",
      answer: "Os domos resistem a ventos de até 200 km/h devido à sua forma aerodinâmica e distribuição uniforme de cargas, superando a maioria das construções convencionais."
    },
    {
      question: "Quanto tempo dura um domo?",
      answer: "Com manutenção adequada, nossos domos têm vida útil de mais de 30 anos. Utilizamos materiais de alta qualidade e estrutura metálica tratada contra corrosão."
    },
    {
      question: "Como é o isolamento térmico?",
      answer: "Os domos oferecem isolamento superior devido à forma esférica que minimiza perdas térmicas. Utilizamos sistemas multicamadas e vidros duplos na versão premium."
    },
    {
      question: "Em que terrenos posso instalar?",
      answer: "Os domos são versáteis e podem ser instalados em diversos terrenos: plano, inclinado, rochoso ou arenoso, sem necessidade de fundações complexas."
    },
    {
      question: "Quanto tempo para construir?",
      answer: "Domos básicos: 3-5 dias. Modelos premium com acabamentos completos: 7-14 dias. Tempo significativamente menor que construções convencionais."
    },
    {
      question: "Qual a manutenção necessária?",
      answer: "Manutenção mínima: inspeções anuais, limpeza semestral da cobertura e verificação das vedações. Até 70% menor que construções convencionais."
    },
    {
      question: "Posso personalizar o design?",
      answer: "Sim! Cada projeto é personalizado conforme suas necessidades. Oferecemos desde acabamentos básicos até versões premium completas com interiores, banheiros e decks."
    },
    {
      question: "Fazem projetos especiais?",
      answer: "Sim, desenvolvemos projetos sob medida para restaurantes, spas, escritórios, estúdios e centros de eventos. Nossa equipe adapta às suas necessidades específicas."
    },
    {
      question: "Como usar no Airbnb?",
      answer: "Perfeitos para Airbnb! Oferecemos consultoria específica para projetos de locação com layouts otimizados. Muitos clientes relatam taxas de ocupação acima de 85%."
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-eco-gray-light">
        <div className="container-eco">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Perguntas <span className="text-eco-gradient">Frequentes</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Tire todas suas dúvidas sobre domos geodésicos, desde aspectos técnicos 
              até investimento e retorno financeiro.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-eco">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="card-eco overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-eco-gray-light/50 transition-colors"
                  >
                    <h3 className="text-lg font-display font-semibold pr-4">{faq.question}</h3>
                    <div className="flex-shrink-0">
                      {openItem === index ? (
                        <Minus className="h-5 w-5 text-primary" />
                      ) : (
                        <Plus className="h-5 w-5 text-primary" />
                      )}
                    </div>
                  </button>
                  
                  {openItem === index && (
                    <div className="px-8 pb-6">
                      <div className="pt-4 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Help */}
      <section className="section-padding bg-eco-gray-light">
        <div className="container-eco">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ainda tem dúvidas?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Nossa equipe de especialistas está pronta para responder qualquer pergunta 
              específica sobre seu projeto de domo geodésico. Entre em contato e receba 
              orientação personalizada.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  <span className="text-2xl">💬</span>
                </div>
                <h3 className="font-display font-semibold mb-2">Consulta Gratuita</h3>
                <p className="text-muted-foreground text-sm">Conversa inicial sem compromisso</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="font-display font-semibold mb-2">Orçamento Detalhado</h3>
                <p className="text-muted-foreground text-sm">Proposta personalizada completa</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  <span className="text-2xl">🏗️</span>
                </div>
                <h3 className="font-display font-semibold mb-2">Acompanhamento Total</h3>
                <p className="text-muted-foreground text-sm">Suporte desde o projeto até a instalação</p>
              </div>
            </div>

            <Button
              variant="eco-cta"
              size="responsive"
              asChild
            >
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Fale com Nossa Equipe
              </a>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FAQ;