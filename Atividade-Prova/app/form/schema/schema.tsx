import { z } from "zod";

export const formSchema = z.object({
  nome: z.string().min(3, "O nome deve ter pelo menos 3 caracteres."),
  idade: z
    .string()
    .min(1, "Informe a idade.")
    .refine((value) => {
      const idade = Number(value);
      return Number.isInteger(idade) && idade >= 1 && idade <= 120;
    }, "Informe uma idade valida entre 1 e 120."),
  endereco: z.string().min(5, "O endereco deve ter pelo menos 5 caracteres."),
});

export type SimpleFormValues = z.infer<typeof formSchema>;
