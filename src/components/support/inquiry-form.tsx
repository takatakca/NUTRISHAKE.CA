import { useEffect, useRef, useState } from "react";
import { pppBusiness } from "@/config/business";
import { usePPP } from "@/context/ppp-store";

type Role = Record<"en" | "fr" | "es", { t: string }>;

const field =
  "w-full scroll-mt-32 border border-border bg-background px-3 py-3 text-base focus-ppp";

/** The browser prepares a draft only. Opening a mail client takes a second, explicit action. */
export function InquiryForm({ roles }: { roles?: readonly Role[] }) {
  const { t, lang } = usePPP();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const draft = useRef<HTMLAnchorElement>(null);
  const subject = roles
    ? t(
        "Employment inquiry — Nutrition Shake",
        "Demande d’emploi — Nutrition Shake",
        "Consulta de empleo — Nutrition Shake",
      )
    : t(
        "Preliminary franchise inquiry — Nutrition Shake",
        "Demande préliminaire de renseignements sur la franchise — Nutrition Shake",
        "Consulta preliminar de franquicia — Nutrition Shake",
      );
  const role = roles?.[roleIndex]?.[lang].t;
  const body = [
    `${t("Name", "Nom", "Nombre")}: ${name.trim()}`,
    `${t("Email", "Courriel", "Correo electrónico")}: ${email.trim()}`,
    ...(role ? [`${t("Role area", "Domaine de poste", "Área de interés")}: ${role}`] : []),
    ...(city.trim()
      ? [
          `${t("Location of interest", "Emplacement d’intérêt", "Ubicación de interés")}: ${city.trim()}`,
        ]
      : []),
    ...(message.trim()
      ? [`${t("Message", "Message", "Mensaje")}: ${message.trim().replace(/\r?\n/g, "\r\n")}`]
      : []),
  ].join("\r\n");
  const draftUrl =
    "mailto:" +
    pppBusiness.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);

  useEffect(() => {
    if (ready) draft.current?.focus();
  }, [ready]);

  return (
    <form
      className="mt-6 grid gap-3 text-sm"
      onChange={() => setReady(false)}
      onSubmit={(event) => {
        event.preventDefault();
        if (ready) draft.current?.focus();
        else setReady(true);
      }}
    >
      <p id="inquiry-instructions" className="text-muted-foreground">
        {roles
          ? t(
              "The role areas shown are not confirmed vacancies. This form only prepares an email draft; nothing is sent until you open, review and send it yourself.",
              "Les domaines de poste affichés ne sont pas des postes vacants confirmés. Ce formulaire prépare seulement un brouillon; rien n’est transmis avant que vous l’ouvriez, le relisiez et l’envoyiez vous-même.",
              "Las áreas de empleo no son vacantes confirmadas. Este formulario solo prepara un borrador; no se envía nada hasta que lo abras, revises y envíes tú mismo.",
            )
          : t(
              "This is an exploratory inquiry only. Franchise availability and terms are not published here. This form only prepares an email draft; nothing is sent until you open, review and send it yourself.",
              "Cette demande est exploratoire. La disponibilité et les conditions de franchise ne sont pas publiées ici. Le formulaire prépare seulement un brouillon; rien n’est transmis avant que vous l’ouvriez, le relisiez et l’envoyiez vous-même.",
              "Esta consulta es exploratoria. La disponibilidad y las condiciones de franquicia no se publican aquí. Este formulario solo prepara un borrador; no se envía nada hasta que lo abras, revises y envíes tú mismo.",
            )}
      </p>
      <label htmlFor="inquiry-name">{t("Full name", "Nom complet", "Nombre completo")}</label>
      <input
        id="inquiry-name"
        required
        autoComplete="name"
        maxLength={100}
        pattern={".*\\S.*"}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={field}
      />
      <label htmlFor="inquiry-email">{t("Email", "Courriel", "Correo electrónico")}</label>
      <input
        id="inquiry-email"
        required
        type="email"
        autoComplete="email"
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={field}
      />
      {roles ? (
        <>
                    <label htmlFor="inquiry-role">
            {t("Role area", "Domaine de poste", "Área de interés")}
          </label>
          <select
            id="inquiry-role"
            className={field}
            value={roleIndex}
            onChange={(e) => setRoleIndex(Number(e.target.value))}
          >
            {roles.map((r, i) => (
              <option key={r.en.t} value={i}>
                {r[lang].t}
              </option>
            ))}
          </select>
        </>
      ) : null}
      <label htmlFor="inquiry-city">
        {t(
          "Location of interest (optional)",
          "Emplacement d’intérêt (facultatif)",
          "Ubicación de interés (opcional)",
        )}
      </label>
      <input
        id="inquiry-city"
        maxLength={100}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className={field}
      />
      <label htmlFor="inquiry-message">
        {t("Message (optional)", "Message (facultatif)", "Mensaje (opcional)")}
      </label>
      <textarea
        id="inquiry-message"
        maxLength={800}
        value={message}
        rows={4}
        onChange={(e) => setMessage(e.target.value)}
        className={field}
      />
      <button
        type="submit"
        aria-describedby="inquiry-instructions"
        className="press-tap mt-1 bg-primary py-3.5 font-display text-xl uppercase leading-none text-primary-foreground focus-ppp"
      >
        {roles
          ? t(
              "Prepare employment inquiry",
              "Préparer une demande d’emploi",
              "Preparar consulta de empleo",
            )
          : t(
              "Prepare franchise inquiry",
              "Préparer une demande de franchise",
              "Preparar consulta de franquicia",
            )}
      </button>
      {ready && (
        <div className="min-w-0 space-y-3 border border-border bg-card p-4">
          <p id="inquiry-preview" className="break-words">
            {t("Draft ready for", "Brouillon prêt pour", "Borrador listo para")} {pppBusiness.email}
          </p>
          <a
            ref={draft}
            href={draftUrl}
            aria-describedby="inquiry-preview inquiry-instructions"
            className="inline-block scroll-my-32 py-3 font-bold underline focus-ppp"
          >
            {t(
              "Open email draft",
              "Ouvrir le brouillon dans ma messagerie",
              "Abrir el borrador en mi correo",
            )}
          </a>
          <p>
            {t(
              "You can also copy this text into your email.",
              "Vous pouvez aussi copier ce texte dans votre courriel.",
              "También puedes copiar este texto en tu correo.",
            )}
          </p>
          <p className="select-text whitespace-pre-wrap break-words">{body}</p>
        </div>
      )}
    </form>
  );
}
