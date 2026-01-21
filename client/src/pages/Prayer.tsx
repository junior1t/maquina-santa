import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Heart, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

const categories = [
  { value: "saude", label: "🏥 Saúde" },
  { value: "relacionamentos", label: "💑 Relacionamentos" },
  { value: "trabalho", label: "💼 Trabalho" },
  { value: "financas", label: "💰 Finanças" },
  { value: "fe", label: "✨ Fé" },
  { value: "familia", label: "👨‍👩‍👧‍👦 Família" },
  { value: "emocional", label: "❤️ Emocional" },
  { value: "outro", label: "📝 Outro" },
];

export default function Prayer() {
  const { user, isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showAdvice, setShowAdvice] = useState(false);
  const [advice, setAdvice] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const createPrayer = trpc.prayer.create.useMutation();
  const generateAdvice = trpc.prayer.generateBiblicalAdvice.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCategory || !title || !description) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }

    try {
      setIsLoading(true);
      const result = await createPrayer.mutateAsync({
        category: selectedCategory as any,
        title,
        description,
      });

      if (result?.insertId) {
        toast.success("Pedido de oração enviado!");
        
        // Generate biblical advice
        const adviceResult = await generateAdvice.mutateAsync({
          prayerId: result.insertId,
        });

        setAdvice(adviceResult);
        setShowAdvice(true);
        
        // Reset form
        setSelectedCategory("");
        setTitle("");
        setDescription("");
      }
    } catch (error) {
      toast.error("Erro ao enviar pedido de oração");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="max-w-md w-full p-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-accent" />
          <h2 className="text-2xl font-bold mb-4">Compartilhe Sua Oração</h2>
          <p className="text-foreground/70 mb-6">
            Faça login para enviar seu pedido de oração e receber conselhos baseados na Bíblia.
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="w-full"
          >
            Fazer Login
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Compartilhe Sua Oração</h1>
          <p className="text-lg text-foreground/70">
            Envie seu pedido de oração e receba conselhos baseados na Bíblia, versículos e encorajamento.
          </p>
        </div>

        {/* Prayer Form */}
        <Card className="p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category */}
            <div>
              <Label htmlFor="category" className="text-base font-semibold mb-2 block">
                Categoria
              </Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-base font-semibold mb-2 block">
                Título do Pedido
              </Label>
              <Input
                id="title"
                placeholder="Ex: Força para enfrentar minha doença"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={255}
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-base font-semibold mb-2 block">
                Descreva Sua Situação
              </Label>
              <Textarea
                id="description"
                placeholder="Conte-nos mais sobre o que você está passando. Quanto mais detalhes, melhor o conselho que podemos oferecer."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-6 text-lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Gerando Conselho...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Pedido de Oração
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Conselhos Bíblicos</h3>
                <p className="text-sm text-foreground/70">
                  Receba conselhos baseados diretamente na Bíblia, com versículos e explicações.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Encorajamento</h3>
                <p className="text-sm text-foreground/70">
                  Mensagens de esperança e força para ajudá-lo a caminhar pela fé.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Advice Dialog */}
      <Dialog open={showAdvice} onOpenChange={setShowAdvice}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Conselho Bíblico para Sua Oração</DialogTitle>
          </DialogHeader>

          {advice && (
            <div className="space-y-6">
              {/* Advice */}
              <div>
                <h3 className="font-semibold mb-3">Conselho</h3>
                <p className="text-foreground/80 leading-relaxed">{advice.advice}</p>
              </div>

              {/* Verses */}
              <div>
                <h3 className="font-semibold mb-3">Versículos Bíblicos</h3>
                <div className="space-y-3">
                  {advice.verses?.map((verse: string, idx: number) => (
                    <div key={idx} className="bg-muted p-4 rounded-lg">
                      <p className="text-sm font-mono text-foreground/80">{verse}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Encouragement */}
              <div>
                <h3 className="font-semibold mb-3">Encorajamento</h3>
                <p className="text-foreground/80 leading-relaxed italic">
                  "{advice.encouragement}"
                </p>
              </div>

              {/* Close Button */}
              <Button onClick={() => setShowAdvice(false)} className="w-full">
                Fechar
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
