"use client";

import { FormEvent, useMemo, useState } from "react";
import { SendHorizontal } from "lucide-react";

import { CONTACT_DATA } from "@/components/contact/contact-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

const INITIAL_STATE: ContactFormState = {
  name: "",
  email: "",
  message: "",
};

function openFallbackMailClient(form: ContactFormState) {
  const subject = `Contato pelo portfólio - ${form.name}`;
  const body = [
    `Nome: ${form.name}`,
    `Email: ${form.email}`,
    "",
    "Mensagem:",
    form.message,
  ].join("\n");

  const mailto = `mailto:${CONTACT_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
}

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const canSubmit = useMemo(() => {
    return form.name.trim() && form.email.trim() && form.message.trim();
  }, [form]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      setStatus("error");
      setFeedback("Preencha nome, e-mail e mensagem antes de enviar.");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as { message?: string; code?: string };

      if (!response.ok) {
        if (payload.code === "SMTP_NOT_CONFIGURED") {
          setStatus("success");
          setFeedback("Abrindo seu aplicativo de email para concluir o envio.");
          openFallbackMailClient(form);
          return;
        }

        throw new Error(payload.message ?? "Não foi possível enviar sua mensagem.");
      }

      setStatus("success");
      setFeedback("Mensagem enviada com sucesso. Retorno em breve.");
      setForm(INITIAL_STATE);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Não foi possível enviar sua mensagem."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="rounded-2xl border-cyan-200/12 bg-slate-900/38 py-5 shadow-none">
      <CardContent className="px-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="text-sm font-medium text-slate-100">
              Nome
            </label>
            <Input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Seu nome"
              autoComplete="name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-email" className="text-sm font-medium text-slate-100">
              Email
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm((current) => ({ ...current, email: event.target.value }))
              }
              placeholder="seu@email.com"
              autoComplete="email"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-slate-100"
            >
              Mensagem
            </label>
            <Textarea
              id="contact-message"
              name="message"
              value={form.message}
              onChange={(event) =>
                setForm((current) => ({ ...current, message: event.target.value }))
              }
              placeholder="Escreva sua mensagem..."
              className="min-h-32"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || !canSubmit}
            className="h-11 w-full rounded-xl bg-cyan-400 text-base font-semibold text-slate-950 hover:bg-cyan-300 disabled:bg-cyan-400/50"
          >
            <SendHorizontal />
            {isSubmitting ? "Enviando..." : "Enviar mensagem"}
          </Button>

          {feedback ? (
            <p
              className={
                status === "success"
                  ? "text-sm text-cyan-300"
                  : "text-sm text-rose-300"
              }
            >
              {feedback}
            </p>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
