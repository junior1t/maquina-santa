import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createPrayerRequest, getPrayerRequestById, updatePrayerRequest, getUserPrayerRequests } from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  prayer: router({
    create: protectedProcedure
      .input(z.object({
        category: z.enum(["saude", "relacionamentos", "trabalho", "financas", "fe", "familia", "emocional", "outro"]),
        title: z.string().min(1).max(255),
        description: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await createPrayerRequest({
          userId: ctx.user.id,
          category: input.category,
          title: input.title,
          description: input.description,
        });
        return result;
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await getPrayerRequestById(input.id);
      }),

    getUserRequests: protectedProcedure
      .query(async ({ ctx }) => {
        return await getUserPrayerRequests(ctx.user.id);
      }),

    generateBiblicalAdvice: protectedProcedure
      .input(z.object({ prayerId: z.number() }))
      .mutation(async ({ input }) => {
        const prayer = await getPrayerRequestById(input.prayerId);
        if (!prayer) throw new Error("Prayer not found");

        const categoryLabels: Record<string, string> = {
          saude: "Saude",
          relacionamentos: "Relacionamentos",
          trabalho: "Trabalho",
          financas: "Financas",
          fe: "Fe",
          familia: "Familia",
          emocional: "Emocional",
          outro: "Outro",
        };

        const prompt = `Voce eh um conselheiro espiritual baseado na Biblia. Uma pessoa esta pedindo oracao e conselho sobre: ${categoryLabels[prayer.category]}.\n\nTitulo: ${prayer.title}\nDescricao: ${prayer.description}\n\nForneça:\n1. Um conselho compassivo e baseado na Biblia\n2. Pelo menos 2-3 versiculos biblicos relevantes com referencias completas (livro, capitulo:versiculo)\n3. Uma mensagem de encorajamento e esperanca\n\nFormate a resposta em JSON com os campos: advice, verses (array de strings), encouragement`;

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "Voce eh um assistente espiritual que fornece conselhos baseados na Biblia com compaixao e sabedoria.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "biblical_advice",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  advice: { type: "string", description: "Conselho baseado na Biblia" },
                  verses: { type: "array", items: { type: "string" }, description: "Versiculos biblicos relevantes" },
                  encouragement: { type: "string", description: "Mensagem de encorajamento" },
                },
                required: ["advice", "verses", "encouragement"],
                additionalProperties: false,
              },
            },
          },
        });

        const content = response.choices[0]?.message.content;
        if (!content || typeof content !== 'string') throw new Error("Failed to generate advice");

        const parsed = JSON.parse(content);
        const biblicalAdvice = `${parsed.advice}\n\n${parsed.encouragement}`;
        const verses = JSON.stringify(parsed.verses);

        await updatePrayerRequest(input.prayerId, {
          biblicalAdvice,
          verses,
          status: "answered",
        });

        return {
          advice: parsed.advice,
          verses: parsed.verses,
          encouragement: parsed.encouragement,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
