import { MessageCircle } from 'lucide-react';

const WhatsAppFloat = () => {
  const whatsappLink = "https://wa.me/5561991970287?text=Ol%C3%A1!%20Conheci%20a%20Eco%20C%C3%BApula%20pelo%20site%20e%20tenho%20interesse%20nos%20domos%20geod%C3%A9sicos.%20Poderiam%20me%20enviar%20mais%20informa%C3%A7%C3%B5es%20e%20um%20or%C3%A7amento%20personalizado%3F";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-8 w-8 group-hover:scale-110 transition-transform duration-300" />
    </a>
  );
};

export default WhatsAppFloat;