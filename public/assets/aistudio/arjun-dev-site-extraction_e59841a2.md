# ARJUN DEV. — Especificação visual e conteúdo do site

> Documento de referência extraído da captura de tela enviada (`image(2).webp`, 736 × 1307 px).
>
> **Escopo:** descrição do layout, conteúdo textual legível, hierarquia, componentes, direção visual, tipografia estimada, paleta aproximada e orientações de implementação.
>
> **Nota de precisão:** a captura não contém HTML, CSS, arquivos de fonte nem os valores originais de design. Portanto, os nomes de fontes, códigos de cor e medidas que não podem ser lidos diretamente são aproximações visuais. Não devem ser tratados como valores originais do site.

---

## 1. Visão geral

Portfólio pessoal de um desenvolvedor de software chamado **Arjun Dev.** O site apresenta uma estética editorial, elegante e minimalista, com aparência premium.

A composição combina:
- Fundo claro em tom marfim/off-white.
- Seções alternadas em preto ou carvão muito escuro.
- Tipografia serifada de alto contraste nos títulos.
- Tipografia sans-serif pequena e discreta nos textos auxiliares.
- Dourado envelhecido/bege como cor de destaque.
- Bastante espaço em branco, linhas finas, bordas discretas e cartões retangulares.
- Fotografia profissional de uma pessoa vestindo terno preto na seção principal.

A página é uma landing page de portfólio de rolagem única (one-page), com navegação por âncoras.

## 2. Estrutura da página

Ordem das seções observadas:

1. Cabeçalho / navegação
2. Hero / apresentação principal
3. About Me / sobre
4. Services I Offer / serviços
5. Technologies I Work With / tecnologias
6. Selected Work / projetos
7. What Clients Say / depoimentos
8. Let’s Build Something Amazing Together / contato
9. Rodapé

A captura mostra a página inteira em uma composição vertical. As proporções abaixo são referências visuais, não medidas CSS originais.

---

## 3. Identidade visual

### 3.1 Direção de arte

**Conceito:** portfólio pessoal sofisticado, profissional e contemporâneo, com linguagem visual editorial.

Palavras-chave:
- Minimalista
- Premium
- Editorial
- Elegante
- Profissional
- Sóbrio
- Alto contraste
- Detalhes dourados

Evitar:
- Gradientes chamativos
- Cores saturadas
- Sombras pesadas
- Cartões excessivamente arredondados
- Ícones coloridos em excesso
- Elementos decorativos que concorram com a fotografia e os títulos

### 3.2 Paleta de cores estimada

Os valores são aproximações obtidas visualmente da imagem. A captura tem compressão e antialiasing, portanto os códigos não garantem correspondência com o CSS original.

| Papel | Cor aproximada | HEX sugerido |
|---|---|---|
| Fundo principal claro | Marfim/off-white | `#F5F1E9` |
| Fundo claro alternativo | Creme muito claro | `#F8F5EF` |
| Fundo de seção escura | Preto carvão | `#111111` |
| Fundo dos cartões escuros | Carvão | `#191919` |
| Bordas sobre fundo escuro | Cinza carvão | `#303030` |
| Texto principal em fundo claro | Preto suave | `#171717` |
| Texto principal em fundo escuro | Branco quente | `#F2EEE7` |
| Texto secundário claro | Cinza médio | `#77736B` |
| Texto secundário escuro | Cinza claro | `#B7B2A9` |
| Destaque dourado | Dourado envelhecido | `#B69A5B` |
| Dourado claro / ícones | Champagne | `#C4AD79` |
| Linhas e divisores claros | Bege acinzentado | `#DED8CC` |

**Uso recomendado:**
- Aproximadamente metade da página utiliza fundo claro e metade utiliza fundo escuro, alternando por seção.
- Dourado reservado a botões principais, pequenos rótulos, ícones, sublinhados, aspas e detalhes de ênfase.
- Texto de leitura deve manter contraste suficiente com o fundo.

### 3.3 Tipografia

A imagem não permite identificar com segurança os nomes exatos das fontes. O que é possível observar:

**Títulos e chamadas**
- Fonte serifada elegante, com contraste entre traços grossos e finos.
- Aparência editorial, semelhante a famílias como `Cormorant Garamond`, `Playfair Display`, `DM Serif Display` ou `Libre Baskerville`.
- Títulos com peso regular ou médio, sem aparência excessivamente pesada.
- Entrelinha relativamente compacta nos títulos grandes.
- Em algumas chamadas, uma palavra ou trecho é destacado em dourado.

**Textos, navegação, etiquetas e botões**
- Fonte sans-serif limpa e discreta, semelhante a `Inter`, `Manrope`, `DM Sans` ou `Montserrat`.
- Tamanho pequeno, peso regular ou médio.
- Navegação e textos auxiliares usam bastante espaço e pouca ênfase.

**Combinação sugerida para reconstrução (não confirmada como original):**
- Títulos: `Cormorant Garamond` ou `Playfair Display`.
- Interface e corpo: `Inter` ou `DM Sans`.

**Hierarquia sugerida:**
- H1 do hero: 48–56 px em desktop.
- Títulos de seção: 30–36 px.
- Títulos de cartões: 17–20 px.
- Corpo: 13–15 px.
- Eyebrows / rótulos de seção: 9–11 px, caixa alta, tracking aumentado.
- Navegação: 11–13 px.

Os tamanhos devem ser ajustados responsivamente e são estimativas de reconstrução.

---

## 4. Cabeçalho / navegação

### Conteúdo

- Marca à esquerda: **ARJUN DEV.**
- Links centrais:
  - Home
  - About
  - Services
  - Projects
  - Testimonials
  - Contact
- Botão à direita: **Let’s Talk**

### Aparência

- Fundo claro, integrado ao hero.
- Marca em serifada, caixa alta, com espaçamento discreto.
- Navegação horizontal e centralizada.
- Links pequenos em sans-serif escura.
- Estado ativo de “Home” indicado por um pequeno sublinhado.
- Botão “Let’s Talk” com fundo dourado envelhecido e texto claro.
- Cabeçalho compacto, com alinhamento vertical central.

### Comportamento recomendado

- Links devem navegar até as respectivas seções.
- “Let’s Talk” deve levar ao formulário ou à área de contato.
- Em telas pequenas, substituir a navegação horizontal por menu compacto.

---

## 5. Hero / apresentação principal

### Composição

- Seção em duas áreas visuais.
- Coluna esquerda com texto, botões e redes sociais.
- Coluna direita dominada por fotografia profissional.
- Fundo claro e iluminação suave.
- A fotografia ocupa grande parte da altura do hero e se aproxima da borda inferior da seção.

### Conteúdo textual visível

Rótulo:
> SOFTWARE DEVELOPER

Título:
> Crafting Digital  
> Experiences That  
> Make an Impact.

A palavra **Impact.** aparece em dourado.

Descrição:
> I build modern, scalable, and high-performance web applications that turn ideas into real-world solutions.

Botões:
- View My Work
- Download CV

Selo de experiência:
> 5+ Years Experience

Ícones sociais:
- GitHub
- LinkedIn
- Twitter/X
- E-mail

### Imagem principal

A captura apresenta um homem com:
- Cabelo escuro e volumoso.
- Barba e óculos.
- Terno preto, camisa preta e lenço claro no bolso.
- Pose sentada, olhando diretamente para a câmera.
- Ambiente interno sofisticado, com parede clara, luminária e planta ao fundo.

A fotografia tem tratamento natural, luz suave e paleta neutra. O sujeito aparece recortado na parte inferior do hero.

**Importante:** a imagem é um elemento essencial da composição. Para reproduzir o visual, usar uma fotografia profissional com enquadramento, iluminação e contraste semelhantes. Não presumir que a imagem original esteja disponível separadamente.

### Elementos e estilo

- Rótulo pequeno em dourado e caixa alta.
- H1 serifado grande, alinhado à esquerda.
- Texto auxiliar em cinza.
- Botão principal dourado.
- Botão secundário textual com ícone de download.
- Selo de experiência com ícone dourado.
- Ícones sociais pequenos, escuros e espaçados.

---

## 6. About Me / sobre

### Conteúdo visível

Rótulo:
> ABOUT ME

Título:
> Passionate about code.  
> Committed to results.

Parágrafo:
> I’m a full-stack developer with 5+ years of experience building web applications that are fast, scalable, and beautiful. I love clean code, thoughtful design, and solving complex problems.

Botão:
> More About Me

### Bloco de informações

Quatro informações em grade:

| Ícone / campo | Valor |
|---|---|
| Name | Arjun Dev |
| Location | Bangalore, India |
| Experience | 5+ Years |
| Email | hello@arjundev.com |

### Layout

- Fundo claro.
- Conteúdo dividido em duas colunas.
- Texto de apresentação à esquerda.
- Grade de informações à direita, em duas colunas e duas linhas.
- Ícones lineares em dourado claro.
- Rótulos pequenos em dourado/cinza e valores em texto escuro.
- Botão secundário com fundo claro, borda fina e texto dourado/cinza.

---

## 7. Services I Offer / serviços

### Aparência da seção

- Fundo preto carvão.
- Título centralizado.
- Quatro cartões alinhados horizontalmente em desktop.
- Cartões escuros, ligeiramente mais claros que o fundo.
- Bordas finas e discretas.
- Ícones lineares dourados no topo.
- Títulos serifados claros.
- Descrições pequenas em cinza claro.

### Cabeçalho

Rótulo:
> WHAT I DO

Título:
> Services I Offer

### Cartões de serviços

**1. Web Development**

> Building responsive, scalable, and high-performance web applications.

**2. Backend Development**

> Designing robust APIs and server-side solutions with modern technologies.

**3. UI/UX Design**

> Creating clean, intuitive, and engaging user experiences that drive results.

**4. Performance Optimization**

> Improving speed, scalability, and overall application performance.

### Ícones sugeridos conforme a aparência

- Web Development: ferramenta / código.
- Backend Development: engrenagem.
- UI/UX Design: símbolo de interface ou experiência.
- Performance Optimization: mão, ferramenta ou símbolo de otimização.

A captura não permite identificar com precisão os arquivos ou a biblioteca dos ícones.

---

## 8. Technologies I Work With / tecnologias

### Cabeçalho

Rótulo:
> TECH STACK

Título:
> Technologies I Work With

### Tecnologias visíveis

A seção apresenta uma linha de logotipos, cada um acompanhado de seu nome:

1. JavaScript
2. TypeScript
3. React
4. Next.js
5. Node.js
6. Express.js
7. MongoDB
8. PostgreSQL
9. Tailwind CSS
10. Git & GitHub

### Aparência

- Fundo claro.
- Título centralizado.
- Logotipos monocromáticos ou em suas cores de marca discretas.
- Cada tecnologia em uma coluna com ícone acima e nome abaixo.
- Espaçamento horizontal regular.
- Nomes pequenos em sans-serif escura.

### Comportamento recomendado

- Em desktop, manter a linha de tecnologias distribuída horizontalmente.
- Em tablet e celular, permitir quebra em múltiplas linhas ou rolagem horizontal.
- Utilizar SVGs oficiais ou ícones de uma biblioteca consistente, respeitando a identidade de cada tecnologia.

---

## 9. Selected Work / projetos

### Cabeçalho

Rótulo:
> FEATURED PROJECTS

Título:
> Selected Work

### Layout

- Fundo claro.
- Três cartões de projeto em uma linha no desktop.
- Cada cartão possui imagem de preview, título, descrição, etiqueta tecnológica e link “View Project”.
- Imagens retangulares horizontais.
- Bordas e sombras discretas ou ausentes.
- Títulos em serifada.
- Descrições em sans-serif pequena.

### Projeto 1 — Analytics Dashboard

Descrição:
> Real-time analytics dashboard with interactive charts and advanced data visualization.

Etiqueta:
> Next.js

A imagem mostra um dashboard escuro em uma tela, com gráficos e indicadores analíticos.

Link:
> View Project →

### Projeto 2 — E-Commerce Platform

Descrição:
> Full-stack e-commerce platform with secure payments and order management.

Etiqueta:
> MERN Stack

A imagem mostra uma página de e-commerce clara, com destaque para produto/mobiliário e layout editorial.

Link:
> View Project →

### Projeto 3 — Fintech Landing Page

Descrição:
> Modern landing page for a fintech startup focused on digital payments.

Etiqueta:
> Tailwind CSS

A imagem mostra uma landing page escura de fintech, com elementos visuais relacionados a pagamentos.

Link:
> View Project →

### Comportamento recomendado

- Imagem e link devem abrir o respectivo estudo de caso ou projeto.
- Os cartões devem manter alturas consistentes.
- Em telas menores, empilhar os projetos verticalmente ou usar carrossel acessível.

---

## 10. Testimonials / depoimentos

### Aparência

- Fundo preto carvão.
- Título centralizado.
- Três cartões de depoimento lado a lado.
- Cartões com fundo escuro e borda fina.
- Aspas decorativas douradas no topo.
- Texto em cinza claro.
- Nome do cliente em tom claro/dourado.
- Cargo e empresa em texto menor.

### Cabeçalho

Rótulo:
> TESTIMONIALS

Título:
> What Clients Say

### Depoimento 1

> Arjun is an exceptional developer. He delivered our project on time with amazing attention to detail and code quality.

Autor:
> — Rohan Mehta

Cargo:
> CEO, FinPay

### Depoimento 2

> Professional, reliable, and talented. Arjun understood our requirements perfectly and built a solution that exceeded expectations.

Autor:
> — Priya Sharma

Cargo:
> Product Manager, TechStart

### Depoimento 3

> Great communication and strong technical skills. I would highly recommend Arjun for any web development project.

Autor:
> — Daniel James

Cargo:
> Founder, StartNext

---

## 11. Contact / formulário

### Composição

- Fundo claro.
- Três colunas:
  1. Chamada e texto à esquerda.
  2. Formulário no centro.
  3. Informações de contato à direita.
- Título serifado.
- Campos retangulares claros com bordas finas.
- Botão dourado na parte inferior do formulário.

### Conteúdo à esquerda

Rótulo:
> GET IN TOUCH

Título:
> Let’s Build Something  
> Amazing Together

Descrição:
> Have a project in mind or want to work together? I’d love to hear from you.

### Campos do formulário

- Your Name
- Your Email
- Your Message

Botão:
> Send Message

O botão aparece com um pequeno ícone de envio.

### Informações de contato

**Email**
> hello@arjundev.com

**Phone**
> +91 98765 43210

**Location**
> Bangalore, India

### Comportamento recomendado

- Nome: campo de texto obrigatório.
- E-mail: campo com validação de formato.
- Mensagem: campo multilinha obrigatório.
- Botão deve enviar os dados para um endpoint ou serviço de formulário configurado.
- Exibir estados de envio, sucesso e erro.
- Não deixar o formulário apenas visual: conectar a um destino real antes de publicar.

---

## 12. Rodapé

### Aparência

- Fundo preto carvão.
- Marca à esquerda.
- Texto de copyright abaixo ou ao lado da marca.
- Links de navegação no centro.
- Botão dourado de voltar ao topo à direita.

### Conteúdo visível

Marca:
> ARJUN DEV.

Copyright:
> © 2025 Arjun Dev. All rights reserved.

Links:
- Home
- About
- Services
- Projects
- Testimonials
- Contact

Controle:
- Botão de voltar ao topo, com ícone de seta para cima.

### Comportamento recomendado

- Links repetem a navegação principal.
- Botão de seta retorna ao topo da página com rolagem suave.

---

## 13. Componentes reutilizáveis

A implementação pode ser organizada nos seguintes componentes:

- `Header`
- `HeroSection`
- `ExperienceBadge`
- `SocialLinks`
- `AboutSection`
- `InfoItem`
- `SectionHeading`
- `ServicesSection`
- `ServiceCard`
- `TechStackSection`
- `TechnologyItem`
- `ProjectsSection`
- `ProjectCard`
- `TestimonialsSection`
- `TestimonialCard`
- `ContactSection`
- `ContactForm`
- `ContactInfo`
- `Footer`
- `BackToTopButton`

### Padrões de componentes

**SectionHeading**
- Eyebrow pequeno em dourado.
- Título serifado.
- Alinhamento central nas seções escuras e nas seções de tecnologias/projetos/depoimentos.

**Card**
- Retangular, raio pequeno ou quase reto.
- Borda fina.
- Padding consistente.
- Sem sombras fortes.
- Fundo conforme a seção.

**Botão primário**
- Fundo dourado envelhecido.
- Texto claro.
- Formato retangular com cantos discretamente arredondados.
- Hover com leve alteração de luminosidade.

**Botão secundário**
- Fundo transparente ou claro.
- Borda fina.
- Texto escuro/dourado.

---

## 14. Espaçamento, dimensões e geometria

As dimensões abaixo são recomendações para reproduzir a aparência, não medidas extraídas do código original.

- Container central: largura máxima aproximada de 1100–1200 px.
- Margens laterais generosas em desktop.
- Seções com padding vertical amplo, aproximadamente 72–110 px.
- Cartões com espaçamento regular entre si.
- Bordas de 1 px em cartões e campos.
- Raio de borda pequeno: aproximadamente 2–6 px.
- Hero com altura suficiente para a fotografia ocupar a área direita sem comprimir o conteúdo textual.
- Imagens de projeto em proporção próxima de 16:9.
- Layout de serviços, projetos e depoimentos em três/quatro colunas conforme a seção.

### Responsividade

**Desktop**
- Header horizontal.
- Hero em duas colunas.
- About em duas colunas.
- Serviços em quatro colunas.
- Tecnologias em linha.
- Projetos em três colunas.
- Depoimentos em três colunas.
- Contato em três colunas.

**Tablet**
- Reduzir paddings e gaps.
- Serviços podem passar a duas colunas.
- Projetos e depoimentos podem passar a duas colunas.
- Contato pode passar a duas colunas.

**Mobile**
- Menu compacto.
- Hero em uma coluna; imagem abaixo ou acima do texto, conforme a direção de arte escolhida.
- Títulos com tamanho fluido.
- About em uma coluna.
- Serviços, projetos e depoimentos empilhados.
- Tecnologias em grade.
- Contato em uma coluna.
- Botões com área de toque confortável.
- Evitar textos e cartões excessivamente pequenos.

---

## 15. Animações e interações

A captura é estática; não é possível confirmar quais animações existem no site original. Para uma reconstrução coerente, usar apenas interações discretas:

- Rolagem suave ao clicar nos links do menu.
- Hover sutil nos botões.
- Pequena elevação ou mudança de borda nos cartões.
- Transição suave de cor em links.
- Animação de entrada leve ao revelar seções, sem atrasos excessivos.
- Botão “Back to top” com rolagem suave.

Não adicionar animações exageradas ou efeitos que prejudiquem a estética editorial.

---

## 16. Acessibilidade e qualidade

- Usar HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Garantir contraste adequado entre textos e fundos.
- Fornecer `alt` descritivo às imagens.
- Garantir navegação por teclado.
- Usar foco visível nos links e botões.
- Associar labels aos campos do formulário.
- Não depender apenas de cor para indicar estado ativo ou erro.
- Respeitar `prefers-reduced-motion`.
- Otimizar imagens e carregar imagens abaixo da dobra com lazy loading.
- Garantir que os ícones tenham rótulos acessíveis quando forem links.

---

## 17. SEO e metadados sugeridos

A imagem não mostra os metadados reais. Sugestão coerente com o conteúdo:

**Title**
> Arjun Dev. | Full-Stack Software Developer

**Meta description**
> Arjun Dev is a full-stack software developer specializing in modern web applications, backend development, UI/UX design, and performance optimization.

**Idioma aparente do conteúdo:** inglês.

**Seções/âncoras sugeridas:**
- `#home`
- `#about`
- `#services`
- `#projects`
- `#testimonials`
- `#contact`

---

## 18. Conteúdo consolidado

Esta seção reúne os textos legíveis da captura em ordem de aparição, para facilitar a implementação.

### Navegação
- ARJUN DEV.
- Home
- About
- Services
- Projects
- Testimonials
- Contact
- Let’s Talk

### Hero
- SOFTWARE DEVELOPER
- Crafting Digital Experiences That Make an Impact.
- I build modern, scalable, and high-performance web applications that turn ideas into real-world solutions.
- View My Work
- Download CV
- 5+ Years Experience

### About
- ABOUT ME
- Passionate about code. Committed to results.
- I’m a full-stack developer with 5+ years of experience building web applications that are fast, scalable, and beautiful. I love clean code, thoughtful design, and solving complex problems.
- More About Me
- Name — Arjun Dev
- Location — Bangalore, India
- Experience — 5+ Years
- Email — hello@arjundev.com

### Services
- WHAT I DO
- Services I Offer
- Web Development — Building responsive, scalable, and high-performance web applications.
- Backend Development — Designing robust APIs and server-side solutions with modern technologies.
- UI/UX Design — Creating clean, intuitive, and engaging user experiences that drive results.
- Performance Optimization — Improving speed, scalability, and overall application performance.

### Technologies
- TECH STACK
- Technologies I Work With
- JavaScript
- TypeScript
- React
- Next.js
- Node.js
- Express.js
- MongoDB
- PostgreSQL
- Tailwind CSS
- Git & GitHub

### Projects
- FEATURED PROJECTS
- Selected Work
- Analytics Dashboard
- Real-time analytics dashboard with interactive charts and advanced data visualization.
- Next.js
- View Project
- E-Commerce Platform
- Full-stack e-commerce platform with secure payments and order management.
- MERN Stack
- View Project
- Fintech Landing Page
- Modern landing page for a fintech startup focused on digital payments.
- Tailwind CSS
- View Project

### Testimonials
- TESTIMONIALS
- What Clients Say
- Arjun is an exceptional developer. He delivered our project on time with amazing attention to detail and code quality.
- Rohan Mehta — CEO, FinPay
- Professional, reliable, and talented. Arjun understood our requirements perfectly and built a solution that exceeded expectations.
- Priya Sharma — Product Manager, TechStart
- Great communication and strong technical skills. I would highly recommend Arjun for any web development project.
- Daniel James — Founder, StartNext

### Contact
- GET IN TOUCH
- Let’s Build Something Amazing Together
- Have a project in mind or want to work together? I’d love to hear from you.
- Your Name
- Your Email
- Your Message
- Send Message
- Email — hello@arjundev.com
- Phone — +91 98765 43210
- Location — Bangalore, India

### Footer
- ARJUN DEV.
- © 2025 Arjun Dev. All rights reserved.
- Home
- About
- Services
- Projects
- Testimonials
- Contact

---

## 19. Observações e limites da extração

1. O material fornecido é uma captura de tela, não o endereço do site nem seu código-fonte.
2. Os textos foram transcritos conforme legíveis na imagem; detalhes muito pequenos podem sofrer limitações de resolução.
3. Não é possível recuperar com certeza a família tipográfica, os pesos exatos, os tokens CSS, os breakpoints, as dimensões originais, os efeitos de hover ou as animações apenas pela imagem.
4. Os HEX da paleta são aproximações para orientar uma reconstrução visual.
5. As imagens de perfil e de projetos aparecem na captura, mas não foram extraídas como arquivos individuais.
6. Os links de redes sociais, CV e projetos são apresentados visualmente, mas seus destinos reais não estão disponíveis na imagem.
7. O telefone, e-mail, nomes e depoimentos são os dados demonstrativos exibidos no layout; não devem ser tratados como informações verificadas de uma pessoa real.

## 20. Brief de implementação

Reconstruir uma landing page de portfólio pessoal em inglês para um desenvolvedor full-stack, mantendo a estética editorial premium da referência. Usar fundo marfim e seções alternadas em carvão, títulos serifados de alto contraste, textos auxiliares sans-serif, detalhes dourados discretos, bastante espaço em branco e cartões com bordas finas. Preservar a ordem das seções e os textos transcritos neste documento. O hero deve ter texto à esquerda e fotografia profissional à direita. As seções de serviços e depoimentos devem usar fundo escuro; tecnologias, projetos, sobre e contato devem usar fundo claro. Garantir responsividade completa, acessibilidade, links funcionais, formulário conectado e imagens otimizadas. Tratar fontes e cores indicadas como aproximações visuais, refinando-as por comparação com a captura original.
