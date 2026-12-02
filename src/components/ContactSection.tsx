import { useState, type FormEvent, type ReactElement } from 'react';
import { Clock, Instagram, Mail, MapPin, Send } from 'lucide-react';
import { activePreset, buildWhatsappUrl, siteConfig } from '../siteConfig';
import { Reveal } from './Reveal';
import { WhatsappIcon } from './WhatsappIcon';

export function ContactSection(): ReactElement {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [urlGerada, setUrlGerada] = useState('');

  const directWhatsappUrl = buildWhatsappUrl();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro('');

    const nomeLimpo = nome.trim();
    const telefoneLimpo = telefone.trim();
    const mensagemLimpa = mensagem.trim();

    if (nomeLimpo.length < 2) {
      setErro('Por favor, informe seu nome.');
      return;
    }

    if (telefoneLimpo.length < 8) {
      setErro('Por favor, informe um telefone ou WhatsApp para retorno.');
      return;
    }

    if (mensagemLimpa.length < 5) {
      setErro('Escreva uma breve mensagem sobre o que você precisa.');
      return;
    }

    const textoCompleto = [
      `Olá! Meu nome é ${nomeLimpo}.`,
      `Telefone para contato: ${telefoneLimpo}`,
      `Mensagem: ${mensagemLimpa}`,
    ].join('\n');

    const waLink = buildWhatsappUrl(textoCompleto);
    setUrlGerada(waLink);

    const anchor = document.createElement('a');
    anchor.href = waLink;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contato" className="bg-[#F5F0E8] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-[600px] mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B08D4A] mb-3">
            Contato
          </p>
          <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.02em] text-[#1A1A1A]">
            {activePreset.contatoTitulo}
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#6B6B6B]">
            {activePreset.contatoSubtitulo}
          </p>
          <div className="w-10 h-[2px] bg-[#B08D4A] mx-auto mt-4 rounded-full" aria-hidden="true" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Coluna esquerda: Mapa + endereço e horário */}
          <Reveal className="lg:col-span-6 space-y-5">
            <div className="bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl overflow-hidden shadow-[0_4px_18px_rgba(26,26,26,0.04)]">
              <div className="aspect-[16/10] w-full bg-[#EAE3D5]">
                <iframe
                  title={`Mapa de localização de ${siteConfig.nome}`}
                  src={siteConfig.mapaEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#B08D4A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                      Endereço do consultório
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A1A1A] leading-relaxed">
                      {siteConfig.endereco}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-[#E5DFD3]">
                  <Clock className="w-5 h-5 text-[#B08D4A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
                      Horário de atendimento
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A1A1A]">
                      {siteConfig.horario}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Coluna direita: Card de contato + Formulário direto para WhatsApp */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="bg-[#FAF8F3] border border-[#E5DFD3] rounded-xl p-6 sm:p-8 shadow-[0_4px_18px_rgba(26,26,26,0.04)]">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-[15px] font-semibold text-[#FAF8F3] bg-[#B08D4A] hover:bg-[#9A7A3E] rounded-lg shadow-xs transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
              >
                <WhatsappIcon className="w-5 h-5 shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 pb-6 border-b border-[#E5DFD3]">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] hover:border-[#B08D4A] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#B08D4A] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#6B6B6B]">Instagram</p>
                    <p className="text-xs font-semibold text-[#1A1A1A] truncate">
                      {siteConfig.instagram}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#F5F0E8] border border-[#E5DFD3] hover:border-[#B08D4A] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#B08D4A] shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#6B6B6B]">E-mail</p>
                    <p className="text-xs font-semibold text-[#1A1A1A] truncate">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-6">
                <h3 className="text-base font-semibold text-[#1A1A1A]">
                  Prefere enviar uma mensagem rápida?
                </h3>
                <p className="text-xs text-[#6B6B6B] mt-1">
                  Preencha os dados abaixo para abrir o WhatsApp com sua mensagem pronta.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                  <div>
                    <label htmlFor="contato-nome" className="block text-xs font-medium text-[#1A1A1A] mb-1">
                      Seu nome
                    </label>
                    <input
                      id="contato-nome"
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex.: Ana Paula"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F0E8] text-[#1A1A1A] placeholder:text-[#8A857C] border border-[#E5DFD3] focus:border-[#B08D4A] focus:outline-none rounded-lg transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contato-telefone" className="block text-xs font-medium text-[#1A1A1A] mb-1">
                      Seu telefone / WhatsApp
                    </label>
                    <input
                      id="contato-telefone"
                      type="tel"
                      required
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                      placeholder="(91) 90000-0000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F0E8] text-[#1A1A1A] placeholder:text-[#8A857C] border border-[#E5DFD3] focus:border-[#B08D4A] focus:outline-none rounded-lg transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contato-mensagem" className="block text-xs font-medium text-[#1A1A1A] mb-1">
                      Sua mensagem
                    </label>
                    <textarea
                      id="contato-mensagem"
                      rows={3}
                      required
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      placeholder="Conte brevemente como posso ajudar ou o melhor período para você."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F0E8] text-[#1A1A1A] placeholder:text-[#8A857C] border border-[#E5DFD3] focus:border-[#B08D4A] focus:outline-none rounded-lg transition-colors resize-y"
                    />
                  </div>

                  {erro && (
                    <p role="alert" className="text-xs font-medium text-[#8E2B2B]">
                      {erro}
                    </p>
                  )}

                  {urlGerada && (
                    <div
                      role="status"
                      className="p-3 bg-[#EFE8DA] border border-[#D8CBB2] rounded-lg text-xs text-[#1A1A1A] flex flex-wrap items-center justify-between gap-2"
                    >
                      <span>Mensagem preparada para o WhatsApp.</span>
                      <a
                        href={urlGerada}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#9A7A3E] underline underline-offset-2"
                      >
                        Abrir conversa agora
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1A1A1A] bg-[#F5F0E8] border border-[#D5CBB8] hover:border-[#B08D4A] hover:bg-[#EDE6D8] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B08D4A]"
                  >
                    <span>Enviar pelo WhatsApp</span>
                    <Send className="w-4 h-4 text-[#B08D4A]" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
