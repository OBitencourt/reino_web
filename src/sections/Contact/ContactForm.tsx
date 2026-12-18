"use client";
import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import Arrow from "@/src/components/Arrow";

const serviceId = "service_reinoweb";
const templateId = "template_i4gqzrg";
const publicKey = "_WAmA6glIKEe4dHty";

type Status = "idle" | "sending" | "sent" | "error";
const field =
  "mt-2 block w-full rounded-none border-b border-current/60 bg-transparent pb-3 text-lg focus:border-current disabled:opacity-70 placeholder:text-white/90";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const pending = useRef(false);
  const sending = status === "sending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const params = {
      from_name: String(fields.get("name")).trim(),
      from_email: String(fields.get("email")).trim(),
      to_name: "Reino Web",
      message: String(fields.get("message")).trim(),
    };
    pending.current = true;
    setStatus("sending");
    try {
      await emailjs.send(serviceId, templateId, params, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }
  return (
    <form
      className="[@media(scripting:none)]:hidden"
      method="post"
      onSubmit={submit}
      onInput={() => {
        if (status === "sent") setStatus("idle");
      }}
    >
      <fieldset disabled={sending} className="grid gap-5 text-sm sm:gap-7 font-medium">
        <label>
          Nome
          <input
            className={field}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Email
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            pattern=".+@.+\..+"
          />
        </label>
        <label>
          Mensagem
          <textarea
            className={`${field} min-h-24 sm:min-h-32`}
            rows={3}
            name="message"
            placeholder="O que gostaria de criar?"
            minLength={5}
            maxLength={4000}
            required
            onChange={({ currentTarget }) =>
              currentTarget.setCustomValidity(
                currentTarget.value.trim().length < 5 ? "Escreva pelo menos cinco caracteres." : "",
              )
            }
          />
        </label>
        <button
          type="submit"
          className="group flex min-h-14 cursor-pointer items-center justify-between gap-6 rounded-md bg-white px-6 text-base font-semibold text-black transition-colors hover:bg-white/90 disabled:cursor-wait disabled:opacity-80"
        >
          {sending ? "A enviar…" : "Enviar mensagem"}{" "}
          <Arrow className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
        </button>
      </fieldset>
      <p role="status" className="mt-3 min-h-6 text-sm font-medium">
        {status === "sent" && "Mensagem enviada. Obrigado pelo contacto!"}
        {status === "error" &&
          "Não foi possível enviar a mensagem. Tente novamente ou contacte-nos por email."}
      </p>
    </form>
  );
}
