import { Check, Home, Users, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import domeModelsImage from '@/assets/dome-models.jpg';
import domeInteriorImage from '@/assets/dome-interior.jpg';
import woodenDomeNature from '@/assets/wooden-dome-nature.jpg';

const Produtos = () => {
  const whatsappLink = "https://wa.me/5561991970287?text=Ol%C3%A1!%20Conheci%20a%20Eco%20C%C3%BApula%20pelo%20site%20e%20tenho%20interesse%20nos%20domos%20geod%C3%A7sicos.%20Poderiam%20me%20enviar%20mais%20informa%C3%A7%C3%B5es%20e%20um%20or%C3%A7amento%20personalizado%3F";

  const domeModels = [
    {
      name: "Domo Compacto",
      diameter: "6m",
      height: "3.5m",
      floorArea: "28m²",
      capacity: "2-4 pessoas",
      mezzanine: "Opcional",
      icon: <Home className="h-6 w-6" />,
      features: ["Ideal para casais", "Instalação rápida"]
    },
    {
      name: "Domo Família",
      diameter: "8m",
      height: "4.5m",
      floorArea: "50m²",
      capacity: "4-6 pessoas",
      mezzanine: "Incluído",
      icon: <Users className="h-6 w-6" />,
      features: ["Mezanino incluído", "Versátil"],
      popular: true
    },
    {
      name: "Domo Premium",
      diameter: "10m",
      height: "5.8m",
      floorArea: "78m²",
      capacity: "6-8 pessoas",
      mezzanine: "Duplo",
      icon: <Maximize className="h-6 w-6" />,
      features: ["Duplo mezanino", "Máximo aproveitamento"]
    }
  ];

  const finishings = [
    {
      type: "Acabamento Básico",
      description: "Estrutura completa pronta para locação padrão",
      features: [
        "Estrutura premium",
        "Cobertura impermeável",
        "Janelas básicas",
        "Piso preparado",
        "Instalações básicas"
      ]
    },
    {
      type: "Acabamento Premium",
      description: "Personalização completa para máximo conforto",
      features: [
        "Interiores personalizados",
        "Decks externos",
        "Banheiros completos",
        "Vidros duplos",
        "Isolamento acústico",
        "Instalações completas",
        "Mezanino personalizado"
      ],
      premium: true
    }
  ];

  return (
    <div className="pt-16">

      {/* Models Introduction */}
      <section id="modelos" className="section-padding bg-eco-gray-light">
        <div className="container-eco">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Nossos <span className="text-eco-gradient">Modelos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Cada modelo foi desenvolvido para atender diferentes necessidades, 
              oferecendo máximo retorno do investimento.
            </p>
          </div>
        </div>
      </section>

      {/* Models Comparison */}
      <section className="section-padding">
        <div className="container-eco">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Escolha o Modelo Ideal
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cada modelo foi desenvolvido para atender diferentes necessidades e capacidades
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {domeModels.map((model, index) => (
              <div key={index} className={`card-eco p-8 relative ${model.popular ? 'ring-2 ring-primary' : ''}`}>
                {model.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-display font-semibold">
                      Mais Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full mb-6 mx-auto">
                  {model.icon}
                </div>
                
                <h3 className="text-2xl font-display font-bold text-center mb-6">{model.name}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="font-display font-medium">Diâmetro</span>
                    <span className="text-primary font-semibold">{model.diameter}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="font-display font-medium">Altura</span>
                    <span className="text-primary font-semibold">{model.height}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="font-display font-medium">Área do Piso</span>
                    <span className="text-primary font-semibold">{model.floorArea}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="font-display font-medium">Capacidade</span>
                    <span className="text-primary font-semibold">{model.capacity}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="font-display font-medium">Mezanino</span>
                    <span className="text-primary font-semibold">{model.mezzanine}</span>
                  </div>
                </div>
                
                
                <Button
                  variant={model.popular ? 'eco' : 'eco-outline'}
                  className="w-full"
                  asChild
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Solicitar Orçamento
                  </a>
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              <strong>Cada projeto é único.</strong> Todos os domos podem ser personalizados 
              conforme suas necessidades específicas.
            </p>
            <Button variant="eco" size="responsive" asChild>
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

      {/* Finishings */}
      <section className="section-padding bg-eco-gray-light">
        <div className="container-eco">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Opções de Acabamento
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Escolha o nível de acabamento que melhor atende ao seu projeto e orçamento
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {finishings.map((finishing, index) => (
              <div key={index} className={`card-eco p-8 ${finishing.premium ? 'ring-2 ring-primary' : ''}`}>
                {finishing.premium && (
                  <div className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-display font-semibold mb-4">
                    Premium
                  </div>
                )}
                
                <h3 className="text-2xl font-display font-bold mb-4">{finishing.type}</h3>
                <p className="text-muted-foreground mb-6">{finishing.description}</p>
                
                <ul className="space-y-3">
                  {finishing.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-eco text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Pronto para Começar seu Projeto?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Receba um orçamento personalizado para o seu domo geodésico. 
            Nossa equipe está pronta para tornar sua visão realidade.
          </p>
          <Button variant="eco-cta" size="responsive" asChild>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar Orçamento Personalizado
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Produtos;