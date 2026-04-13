import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { CONTACT_DATA } from "@/components/contact/contact-data";

export function ContactChannels() {
  return (
    <div>
      <h3 className="text-3xl font-semibold tracking-[-0.02em] text-slate-100">
        Vamos conversar
      </h3>
      <p className="mt-3 max-w-xl text-[1.08rem] leading-relaxed text-slate-400">
        Estou aberto a oportunidades de trabalho, freelance e colaboração em
        projetos. Entre em contato por qualquer um dos canais abaixo.
      </p>

      <ul className="mt-6 space-y-3">
        <li>
          <Link
            href={`mailto:${CONTACT_DATA.email}`}
            className="group inline-flex items-center gap-3 text-[1.03rem] text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-400">
              <Mail className="size-4" />
            </span>
            {CONTACT_DATA.email}
          </Link>
        </li>

        <li>
          <Link
            href={`tel:${CONTACT_DATA.phone.replace(/\D/g, "")}`}
            className="group inline-flex items-center gap-3 text-[1.03rem] text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-400">
              <Phone className="size-4" />
            </span>
            {CONTACT_DATA.phone}
          </Link>
        </li>

        <li>
          <Link
            href={CONTACT_DATA.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 text-[1.03rem] text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-400">
              <FaGithub className="size-4" />
            </span>
            GitHub
          </Link>
        </li>

        <li>
          <Link
            href={CONTACT_DATA.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 text-[1.03rem] text-slate-300 transition-colors hover:text-cyan-300"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl border border-cyan-300/15 bg-cyan-400/10 text-cyan-400">
              <FaLinkedin className="size-4" />
            </span>
            LinkedIn
          </Link>
        </li>
      </ul>
    </div>
  );
}
