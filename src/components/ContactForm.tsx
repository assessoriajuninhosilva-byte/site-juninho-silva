"use client";

import { useState } from "react";
import { getSupabase } from "@/lib/supabase";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    const n = name.trim();
    const c = contact.trim();
    const m = message.trim();

    if (!n || !m) {
      setStatus("error");
      setFeedback("Por favor, preencha seu nome e a mensagem.");
      return;
    }

    const supabase = getSupabase();
    if (!supabase) {
      setStatus("error");
      setFeedback(
        "O envio online não está configurado no momento. Por favor, use o WhatsApp."
      );
      return;
    }

    setStatus("loading");
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: n,
        contact: c || null,
        message: m,
      });
      if (error) throw error;
      setStatus("success");
      setFeedback("Mensagem enviada! Em breve retorno o contato.");
      setName("");
      setContact("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Não foi possível enviar agora. Tente novamente ou chame no WhatsApp."
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-field">
        <label className="form-label" htmlFor="name">
          Nome
        </label>
        <input
          id="name"
          name="name"
          className="form-input"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          maxLength={120}
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="contact">
          WhatsApp ou e-mail <span className="form-optional">(opcional)</span>
        </label>
        <input
          id="contact"
          name="contact"
          className="form-input"
          type="text"
          autoComplete="email"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Como posso te responder?"
          maxLength={200}
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="message">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          className="form-input form-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Conte um pouco sobre o que você precisa..."
          rows={5}
          maxLength={5000}
          required
        />
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Enviando..." : "Enviar mensagem"}
          <span className="btn-arrow" aria-hidden="true" />
        </button>
      </div>

      {feedback ? (
        <p
          className={`form-feedback ${status === "success" ? "is-success" : "is-error"}`}
          role="status"
          aria-live="polite"
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
