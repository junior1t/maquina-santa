import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Lightbulb, BookOpen, Zap, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

/**
 * Design Philosophy: Minimalismo Contemplativo
 * - Espaço sagrado com muito branco/off-white
 * - Tipografia hierárquica (Playfair Display para títulos, Poppins para corpo)
 * - Paleta: Slate-blue profundo, dourado suave, branco puro
 * - Movimento sutil: transições suaves, fade-ins delicados
 * - Foco na mensagem, não no design
 */

const comfortMessages = [
  {
    title: "Paz em Meio à Correria",
    message: "Jesus disse: 'Deixo com vocês a paz; a minha paz dou a vocês.' - João 14:27",
    icon: Heart,
  },
  {
    title: "Você Não Está Sozinho",
    message: "Porque Deus disse: 'Nunca te deixarei, nem te abandonarei.' - Hebreus 13:5",
    icon: MessageCircle,
  },
  {
    title: "Esperança para Hoje",
    message: "Pois sabemos que Deus age em todas as coisas para o bem dos que o amam. - Romanos 8:28",
    icon: Lightbulb,
  },
  {
    title: "Força para Continuar",
    message: "Tudo posso naquele que me fortalece. - Filipenses 4:13",
    icon: BookOpen,
  },
];

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedMessage, setSelectedMessage] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useState<HTMLVideoElement | null>(null)[1];

  const handleReceiveMessage = () => {
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  };

  const toggleAudio = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section com Vídeo */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video
          ref={(el) => {
            if (el) {
              el.muted = isMuted;
            }
          }}
          autoPlay
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Botão de Som Flutuante */}
        <button
          onClick={toggleAudio}
          className="absolute top-8 right-8 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
          aria-label={isMuted ? "Ativar som" : "Desativar som"}
        >
          {isMuted ? (
            <VolumeX className="w-6 h-6" />
          ) : (
            <Volume2 className="w-6 h-6" />
          )}
        </button>

        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            A Máquina Santa
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow-md font-light">
            Um momento de paz na sua jornada
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleReceiveMessage}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              ⚡ Receber uma Palavra de Conforto
            </Button>
            <Button
              onClick={() => setLocation("/prayer")}
              variant="outline"
              className="px-8 py-6 text-lg rounded-full shadow-lg transition-all duration-300 hover:shadow-xl"
            >
              <Zap className="w-5 h-5 mr-2" />
              Compartilhar Minha Oração
            </Button>
          </div>
        </div>
      </section>

      {/* Mensagem Flutuante */}
      {showMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <Card className="max-w-md w-full bg-card border-border shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="p-8 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h2 className="text-2xl font-semibold mb-4 text-foreground">
                {comfortMessages[selectedMessage].title}
              </h2>
              <p className="text-lg text-foreground/80 italic mb-6 leading-relaxed">
                "{comfortMessages[selectedMessage].message}"
              </p>
              <p className="text-sm text-muted-foreground">
                Que Deus abençoe sua jornada 🙏
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Seção: O que é a Máquina Santa */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-foreground">
            Sobre a Máquina Santa
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed mb-8">
            Enquanto você se desloca pela cidade, a Máquina Santa está aqui para oferecer uma palavra de conforto, esperança e conexão com o evangelho de Jesus Cristo. Cada viagem é uma oportunidade de paz espiritual.
          </p>
          <div className="h-1 w-24 bg-accent mx-auto"></div>
        </div>
      </section>

      {/* Seção: Mensagens de Conforto */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">
            Palavras que Transformam
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {comfortMessages.map((msg, idx) => {
              const Icon = msg.icon;
              return (
                <Card
                  key={idx}
                  className="p-8 bg-card border-border hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => {
                    setSelectedMessage(idx);
                    handleReceiveMessage();
                  }}
                >
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {msg.title}
                  </h3>
                  <p className="text-foreground/60 italic text-sm">
                    Clique para receber esta palavra
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seção: Missão */}
      <section className="py-24 px-4 bg-background">
        <div className="max-w-3xl mx-auto">
          <div
            className="relative rounded-lg overflow-hidden shadow-lg"
            style={{
              backgroundImage: "url('/images/divine-presence.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "400px",
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Sua Jornada é Sagrada
              </h2>
              <p className="text-xl text-white/90 max-w-xl mb-8">
                Cada momento é uma oportunidade de encontro com o divino. Que você sinta a presença de Deus em cada passo.
              </p>
              <Button
                onClick={handleReceiveMessage}
                className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-full"
              >
                Receber Bênção
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Seção: QR Code para Compartilhar */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">
            Compartilhe a Paz
          </h2>
          <p className="text-lg text-foreground/70 mb-12">
            Escaneie o QR Code durante sua corrida ou compartilhe este site com amigos e familiares.
          </p>
          <div className="inline-block">
            <img
              src="/images/qrcode-maquina-santa.png"
              alt="QR Code - Máquina Santa"
              className="w-64 h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12 px-4">
        <div className="max-w-5xl mx-auto text-center text-foreground/60">
          <p className="mb-4">
            A Máquina Santa — Conforto Espiritual em Movimento
          </p>
          <p className="text-sm">
            Feita com ❤️ para levar esperança e fé a cada jornada
          </p>
          <p className="text-xs mt-4">
            "Deixo com vocês a paz; a minha paz dou a vocês." — João 14:27
          </p>
        </div>
      </footer>
    </div>
  );
}
