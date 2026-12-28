import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteUrl } from "@/lib/site-url";
import ConversaoDrFrederico from "./ConversaoDrFrederico";
import s from "./dr-frederico.module.css";

// Página do Dr. Frederico Prado, usada como destino de anúncios.
// O rastreamento (Google, Meta e Clarity) vem do layout do site.

const title = "Neurologista em Teresina | Dr. Frederico Prado";
const description =
  "Consulta de neurologia e eletroneuromiografia em Teresina com o Dr. Frederico Prado, CRM-PI 4096, na Clínica Neuropleno, Ininga. Agende pelo WhatsApp (86) 98851-9192.";
const foto = "/images/equipe/dr-frederico-maia-prado.jpg";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "neurologista Teresina",
    "eletroneuromiografia Teresina",
    "Dr. Frederico Prado",
  ],
  alternates: { canonical: "/dr-frederico" },
  openGraph: {
    title,
    description,
    url: "/dr-frederico",
    siteName: "Clínica Neuropleno",
    locale: "pt_BR",
    type: "website",
    images: [
      { url: foto, width: 801, height: 894, alt: "Dr. Frederico Prado" },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: [foto] },
};

const link = (texto: string) =>
  `https://wa.me/5586988519192?text=${encodeURIComponent(texto)}`;

const wa = {
  consulta: link(
    "Olá, vim pela página do Dr. Frederico Prado e gostaria de agendar uma consulta.",
  ),
  exame: link(
    "Olá, vim pela página do Dr. Frederico Prado e gostaria de agendar uma eletroneuromiografia.",
  ),
};

const dados = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Frederico Maia Prado",
  medicalSpecialty: "Neurologic",
  url: `${siteUrl}/dr-frederico`,
  image: `${siteUrl}${foto}`,
  telephone: "+55 86 98851-9192",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Gov. Joca Pires, 2020, Ininga, Centro Médico San Vitta",
    addressLocality: "Teresina",
    addressRegion: "PI",
    addressCountry: "BR",
  },
  openingHours: ["Mo-Th 08:00-19:00", "Fr 08:00-17:00"],
};

export default function PaginaDrFrederico() {
  return (
    <div className={s.p}>
      <ConversaoDrFrederico />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }}
      />
      <header>
        <div className={s.w}>
          <Link href="/" aria-label="Site da Clínica Neuropleno">
            <Image
              src="/images/marca/logo-footer.png"
              alt="Clínica Neuropleno"
              width={1024}
              height={195}
            />
          </Link>
          <nav aria-label="Seções">
            <a href="#consulta">Consulta</a>
            <a href="#exame">Eletroneuromiografia</a>
            <a href="#medico">O médico</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a
            className={`${s.btn} ${s.b1}`}
            href={wa.consulta}
            target="_blank"
            rel="noopener"
          >
            Agendar
          </a>
        </div>
      </header>
      <main id="main-content">
        <section className={s.hero}>
          <div className={s.g}>
            <div className={s.t}>
              <h1>Neurologista em Teresina</h1>
              <p className={s.who}>
                Dr. Frederico Prado, neurologista e neurofisiologista clínico
              </p>
              <p className={s.d}>
                Consulta de neurologia e exame de eletroneuromiografia na
                Clínica Neuropleno, no Ininga.
              </p>
              <p className={s.reg}>Médico · CRM-PI 4096 · RQE 3578 / 3579</p>
              <div className={s.cta}>
                <a
                  className={`${s.btn} ${s.b1}`}
                  href={wa.consulta}
                  target="_blank"
                  rel="noopener"
                >
                  Agendar consulta
                </a>
                <a
                  className={`${s.btn} ${s.b2}`}
                  href={wa.exame}
                  target="_blank"
                  rel="noopener"
                >
                  Agendar eletroneuromiografia
                </a>
              </div>
            </div>
            <figure>
              <Image
                src="/images/equipe/dr-frederico-maia-prado.jpg"
                alt="Dr. Frederico Prado, de terno azul-marinho, sentado"
                width={801}
                height={894}
                preload
              />
            </figure>
          </div>
        </section>
        <section className={s.sec} id="consulta">
          <div className={s.w}>
            <div className={s.sint}>
              <div>
                <h2>Quando procurar um neurologista</h2>
                <p className={s.lead}>
                  A consulta começa pela sua história: o que você sente, há
                  quanto tempo e o que já investigou. Depois vêm o exame
                  neurológico e, se for preciso, os exames complementares.
                </p>
                <a
                  className={`${s.btn} ${s.b3}`}
                  href={wa.consulta}
                  target="_blank"
                  rel="noopener"
                >
                  Agendar consulta
                </a>
              </div>
              <ul>
                <li>
                  <h3>Dor de cabeça e enxaqueca</h3>
                  <p>
                    Crises que se repetem, atrapalham a rotina ou mudaram de
                    padrão.
                  </p>
                </li>
                <li>
                  <h3>Dor de cabeça que vem do pescoço</h3>
                  <p>
                    Dor que começa na nuca ou piora com o movimento do pescoço.
                  </p>
                </li>
                <li>
                  <h3>Formigamento, dormência ou fraqueza</h3>
                  <p>Nas mãos, nos pés, nos braços ou nas pernas.</p>
                </li>
                <li>
                  <h3>Esquecimentos</h3>
                  <p>Falhas de memória percebidas por você ou pela família.</p>
                </li>
                <li>
                  <h3>Tremores e crises convulsivas</h3>
                  <p>Para investigar a causa e definir o acompanhamento.</p>
                </li>
              </ul>
            </div>
            <p className={s.sos}>
              <strong>É emergência?</strong> Fraqueza súbita de um lado, fala
              enrolada, rosto torto ou dor de cabeça muito forte que começou de
              repente: vá ao pronto-socorro ou ligue <a href="tel:192">192</a>.
              Não espere resposta pelo WhatsApp.
            </p>
          </div>
        </section>
        <section className={`${s.sec} ${s.ex}`} id="exame">
          <div className={s.w}>
            <h2>Eletroneuromiografia em Teresina</h2>
            <p className={s.lead}>
              O exame mostra como estão funcionando os nervos e os músculos.
              Ajuda a investigar dormência, formigamento, perda de força e dores
              que descem pelo braço ou pela perna, como na suspeita de síndrome
              do túnel do carpo.
            </p>
            <svg
              className={s.desk}
              viewBox="0 0 1180 210"
              role="img"
              aria-label="Ilustração: um estímulo no nervo gera, instantes depois, uma resposta registrada no músculo"
            >
              <path
                d="M0 130H250l6-74 6 74H520c26 0 34-112 66-112s38 164 74 164 38-52 72-52H1180"
                fill="none"
                stroke="#0b6f92"
                strokeWidth="5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <text x="256" y="40" textAnchor="middle">
                Estímulo no nervo
              </text>
              <text x="640" y="40">
                Resposta do músculo
              </text>
              <path
                d="M262 160H520M262 152v16M520 152v16"
                stroke="#023047"
                strokeWidth="2"
              />
              <text x="391" y="190" textAnchor="middle">
                Tempo medido no exame
              </text>
            </svg>
            <svg
              className={s.mob}
              viewBox="0 0 350 190"
              role="img"
              aria-label="Ilustração: um estímulo no nervo gera, instantes depois, uma resposta registrada no músculo"
            >
              <path
                d="M0 110H50l5-56 5 56H180c14 0 18-84 38-84s22 126 44 126 22-42 42-42H350"
                fill="none"
                stroke="#0b6f92"
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <text x="6" y="38" style={{ fontSize: 15 }}>
                Estímulo
              </text>
              <text x="246" y="38" style={{ fontSize: 15 }}>
                Resposta
              </text>
              <path
                d="M60 136H180M60 130v12M180 130v12"
                stroke="#023047"
                strokeWidth="2"
              />
              <text
                x="120"
                y="164"
                textAnchor="middle"
                style={{ fontSize: 15 }}
              >
                Tempo medido
              </text>
            </svg>
            <ol className={s.steps}>
              <li>
                <h3>Primeiro, a condução dos nervos</h3>
                <p>
                  Pequenos estímulos elétricos na pele mostram a velocidade e a
                  intensidade do sinal. A sensação é de choques rápidos.
                </p>
              </li>
              <li>
                <h3>Depois, a atividade dos músculos</h3>
                <p>
                  Uma agulha fina e descartável registra o músculo em repouso e
                  em movimento. O incômodo costuma ser breve.
                </p>
              </li>
            </ol>
            <dl className={s.facts}>
              <div>
                <dt>Pedido médico</dt>
                <dd>Necessário. Pode ser de outro médico.</dd>
              </div>
              <div>
                <dt>Duração</dt>
                <dd>Em geral, de 30 a 60 minutos.</dd>
              </div>
              <div>
                <dt>Preparo</dt>
                <dd>Sem jejum. Pele limpa, sem creme ou óleo.</dd>
              </div>
            </dl>
            <div className={s.cta}>
              <a
                className={`${s.btn} ${s.b3}`}
                href={wa.exame}
                target="_blank"
                rel="noopener"
              >
                Agendar eletroneuromiografia
              </a>
            </div>
          </div>
        </section>
        <section className={`${s.sec} ${s.med}`} id="medico">
          <div className={s.w}>
            <Image
              src="/images/estrutura/consultorio.jpg"
              alt="Consultório da Clínica Neuropleno"
              width={1920}
              height={1280}
            />
            <div>
              <h2>Quem atende você</h2>
              <p className={s.txt}>
                <strong>Dr. Frederico Maia Prado</strong> é médico neurologista
                e neurofisiologista clínico. Atende em consulta e realiza a
                eletroneuromiografia, definindo quais nervos e músculos avaliar
                a partir dos seus sintomas e do pedido médico.
              </p>
              <p className={s.txt}>CRM-PI 4096 · RQE 3578 / 3579</p>
              <figure>
                <blockquote>
                  “Médico Dr. Frederico atencioso, cuidadoso, minucioso com
                  todos os detalhes.”
                </blockquote>
                <figcaption>
                  Paciente da clínica, em avaliação no Google. A Neuropleno tem{" "}
                  <a
                    href="https://www.google.com/search?q=Cl%C3%ADnica+NeuroPleno+Teresina#lrd=0x78e3900166e35df:0xdf1f22a8adfe7098,1,,,,"
                    target="_blank"
                    rel="noopener"
                  >
                    nota 4,9 em 64 avaliações
                  </a>
                  .
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className={`${s.sec} ${s.faq}`} id="duvidas">
          <div className={s.w}>
            <div>
              <h2>Dúvidas frequentes</h2>
              <p className={s.lead}>
                Se a sua não estiver aqui, a equipe responde pelo WhatsApp no
                horário de atendimento.
              </p>
            </div>
            <dl>
              <div>
                <dt>O que levar na consulta?</dt>
                <dd>
                  Documento com foto, exames e laudos anteriores e a lista dos
                  remédios que você usa. Se a queixa é dor de cabeça, anote os
                  dias e a duração das crises.
                </dd>
              </div>
              <div>
                <dt>Não tenho pedido médico. Posso fazer o exame?</dt>
                <dd>
                  A eletroneuromiografia é feita com indicação médica. Sem
                  pedido, o primeiro passo é a consulta, em que o médico avalia
                  se o exame é necessário.
                </dd>
              </div>
              <div>
                <dt>O exame dói?</dt>
                <dd>
                  Causa algum desconforto, mas a maioria das pessoas tolera bem.
                  Se precisar, avise e o exame é pausado.
                </dd>
              </div>
              <div>
                <dt>Como me preparar para o exame?</dt>
                <dd>
                  Alimente-se normalmente, tome banho e não use creme,
                  hidratante ou óleo na pele nesse dia. Vá com roupa
                  confortável. Ao agendar, avise se usa anticoagulante,
                  marca-passo ou outro dispositivo implantado, e não suspenda
                  remédio por conta própria.
                </dd>
              </div>
              <div>
                <dt>Quais são os valores e as formas de atendimento?</dt>
                <dd>
                  A equipe informa valores, horários e formas de pagamento pelo
                  WhatsApp da clínica.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
      <footer>
        <div className={s.end}>
          <Image
            src="/images/estrutura/recepcao.jpg"
            alt="Recepção do Centro Médico San Vitta, onde fica a Clínica Neuropleno"
            width={1920}
            height={1280}
          />
          <div>
            <h2>Agende seu atendimento</h2>
            <dl>
              <div>
                <dt>Onde</dt>
                <dd>
                  Clínica Neuropleno, Centro Médico San Vitta
                  <br />
                  R. Gov. Joca Pires, 2020, Ininga, Teresina/PI
                  <br />
                  <a
                    href="https://www.google.com/maps/search/?api=1&amp;query=Cl%C3%ADnica%20Neuropleno%2C%20R.%20Gov.%20Joca%20Pires%2C%202020%2C%20Ininga%2C%20Teresina%2FPI"
                    target="_blank"
                    rel="noopener"
                  >
                    Como chegar
                  </a>
                </dd>
              </div>
              <div>
                <dt>Quando</dt>
                <dd>
                  Segunda a quinta, das 8h às 19h
                  <br />
                  Sexta, das 8h às 17h
                </dd>
              </div>
              <div>
                <dt>Contato</dt>
                <dd>
                  WhatsApp e telefone:{" "}
                  <a href="tel:+5586988519192">(86) 98851-9192</a>
                  <br />
                  Instagram:{" "}
                  <a
                    href="https://www.instagram.com/neuroplenoclinica"
                    target="_blank"
                    rel="noopener"
                  >
                    @neuroplenoclinica
                  </a>
                </dd>
              </div>
            </dl>
            <div className={s.cta}>
              <a
                className={`${s.btn} ${s.b1}`}
                href={wa.consulta}
                target="_blank"
                rel="noopener"
              >
                Agendar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className={`${s.w} ${s.leg}`}>
          <p>
            Dr. Frederico Maia Prado · Médico · Neurologista e neurofisiologista
            clínico · CRM-PI 4096 · RQE 3578 / 3579
          </p>
          <p id="privacidade">
            <strong>Privacidade:</strong> esta página não tem formulário e não
            pede seus dados. Ao clicar em um botão de agendamento, a conversa
            segue no WhatsApp da clínica. O site usa ferramentas do Google, da
            Meta e da Microsoft para medir visitas, cliques e o uso das páginas.
          </p>
          <p>
            O conteúdo é informativo e não substitui a consulta médica. © 2026
            Clínica Neuropleno.
          </p>
        </div>
      </footer>
      <a
        className={s.fab}
        href={wa.consulta}
        target="_blank"
        rel="noopener"
        aria-label="Agendar pelo WhatsApp"
      >
        <svg
          width={30}
          height={30}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.4 19L4 20z" />
          <path d="M8.5 11h7M8.5 14h4.5" strokeLinecap="round" />
        </svg>
      </a>
    </div>
  );
}
