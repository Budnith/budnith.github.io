{
/* ===== Conteúdo editável (altere os textos aqui) ===== */
const ico = {
  empresa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5"/></svg>',
  exec:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
  familia:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 21v-2a5 5 0 0 1 10 0v2M13 21v-1.5a4 4 0 0 1 8 0V21"/></svg>',
  liberal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0L7 7M17 7l-3 7a3 3 0 0 0 6 0l-3-7"/></svg>'
};

const G = (a,b) => `<defs><linearGradient id="g${a}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b[0]}"/><stop offset="1" stop-color="${b[1]}"/></linearGradient></defs><rect width="400" height="500" fill="url(#g${a})"/>`;
const sky = ['#2c4659','#0c1621'];
const win = (x,y,c,r,w,h,gx,gy,lit) => { let o=''; for(let i=0;i<c;i++)for(let k=0;k<r;k++){const on=lit&&((i*7+k*3)%5===0);o+=`<rect x="${x+i*(w+gx)}" y="${y+k*(h+gy)}" width="${w}" height="${h}" fill="${on?'#e9dfb8':'#3d5870'}" opacity="${on?.9:.8}"/>`;} return o; };
const areas = [
  ['Banco','Conta, crédito e tarifas. Olhamos o que fica parado sem render e o que está custando caro sem você perceber.',
   G(0,sky)+'<circle cx="300" cy="90" r="34" fill="#c5d3d8" opacity=".25"/><path d="M80 170 L200 110 L320 170Z" fill="#9fb3c1"/><path d="M80 170 L200 110 L200 170Z" fill="#c5d3d8"/><rect x="88" y="170" width="224" height="14" fill="#7f95a3"/>'+[0,1,2,3,4].map(i=>`<rect x="${100+i*44}" y="186" width="20" height="120" fill="${i%2?'#8aa0ae':'#b2c3cd'}"/><rect x="${100+i*44}" y="186" width="7" height="120" fill="#6d8392"/>`).join('')+'<rect x="80" y="306" width="240" height="14" fill="#7f95a3"/><rect x="66" y="320" width="268" height="12" fill="#5d7484"/><rect x="52" y="332" width="296" height="12" fill="#4a6070"/>'],
  ['Corretora','Investimentos organizados de acordo com o seu perfil de investidor e com o prazo de cada objetivo.',
   G(1,sky)+'<rect x="60" y="80" width="280" height="180" rx="10" fill="#15263a" stroke="#4f6b80" stroke-width="6"/><path d="M80 220 L120 200 L150 210 L190 160 L220 175 L260 120 L320 105" fill="none" stroke="#c5d3d8" stroke-width="4" stroke-linejoin="round"/><path d="M80 220 L120 200 L150 210 L190 160 L220 175 L260 120 L320 105 L320 245 L80 245Z" fill="#c5d3d8" opacity=".12"/>'+[[96,180,30],[136,190,24],[176,150,34],[216,165,22],[256,112,30],[296,100,26]].map(([x,y,h],i)=>`<rect x="${x}" y="${y}" width="10" height="${h}" fill="${i%3?'#8fb7a7':'#b58b8b'}" opacity=".8"/>`).join('')+'<rect x="180" y="262" width="40" height="40" fill="#3a5466"/><rect x="130" y="300" width="140" height="10" rx="5" fill="#4f6b80"/>'],
  ['Seguros','Coberturas de vida e de patrimônio na medida certa, avaliadas pessoa por pessoa, para proteger quem depende de você.',
   G(2,['#1d3142','#0c1621'])+Array.from({length:26},(_,i)=>`<line x1="${(i*53)%400}" y1="${(i*37)%300}" x2="${(i*53)%400-6}" y2="${(i*37)%300+18}" stroke="#9fb3c1" stroke-width="2" opacity=".35"/>`).join('')+'<path d="M90 190 Q200 70 310 190 Q290 172 255 180 Q228 160 200 180 Q172 160 145 180 Q110 172 90 190Z" fill="#c5d3d8"/><path d="M200 82 Q250 120 255 180 Q228 160 200 180Z" fill="#9fb3c1"/><line x1="200" y1="180" x2="200" y2="300" stroke="#c5d3d8" stroke-width="5"/><path d="M200 300 q0 18 -16 18" fill="none" stroke="#c5d3d8" stroke-width="5" stroke-linecap="round"/><path d="M140 330 L200 290 L260 330 L260 380 L140 380Z" fill="#3a5466"/><rect x="186" y="345" width="28" height="35" fill="#e9dfb8" opacity=".85"/>'],
  ['Empresa','Pessoa física e jurídica separadas, liquidez planejada e o caixa da empresa trabalhando com estratégia.',
   G(3,sky)+'<rect x="40" y="170" width="80" height="200" fill="#223a4d"/>'+win(52,184,3,8,14,14,10,10,0)+'<rect x="140" y="70" width="120" height="300" fill="#3a5466"/><rect x="140" y="70" width="34" height="300" fill="#2b4659"/>'+win(184,88,3,13,16,12,8,8,1)+'<rect x="280" y="130" width="84" height="240" fill="#223a4d"/>'+win(292,146,3,10,14,12,10,10,1)+'<rect x="0" y="370" width="400" height="130" fill="#0c1621"/>'],
  ['Imóveis','O peso dos imóveis no seu patrimônio, financiamentos, consórcios e o impacto de cada decisão no plano.',
   G(4,sky)+'<path d="M70 210 L170 140 L270 210Z" fill="#9fb3c1"/><path d="M170 140 L270 210 L170 210Z" fill="#7f95a3"/><rect x="85" y="210" width="170" height="140" fill="#3a5466"/><rect x="85" y="210" width="60" height="140" fill="#2b4659"/><rect x="160" y="290" width="36" height="60" fill="#1b2d3b"/>'+win(108,232,2,2,24,24,96,0,1)+win(210,232,1,1,26,26,0,0,1)+'<rect x="280" y="190" width="70" height="160" fill="#223a4d"/>'+win(292,204,2,5,18,16,10,12,1)+'<rect x="0" y="350" width="400" height="150" fill="#0c1621"/><rect x="60" y="350" width="300" height="6" fill="#4a6070"/>'],
  ['Exterior','Parte do patrimônio em dólar, com meta, prazo e atenção à tributação e à sucessão fora do Brasil.',
   G(5,sky)+'<circle cx="200" cy="200" r="120" fill="#223a4d" stroke="#9fb3c1" stroke-width="3"/><ellipse cx="200" cy="200" rx="50" ry="120" fill="none" stroke="#9fb3c1" stroke-width="2" opacity=".7"/><ellipse cx="200" cy="200" rx="95" ry="120" fill="none" stroke="#9fb3c1" stroke-width="2" opacity=".5"/><line x1="80" y1="200" x2="320" y2="200" stroke="#9fb3c1" stroke-width="2" opacity=".7"/><path d="M92 150 H308 M92 250 H308" stroke="#9fb3c1" stroke-width="2" opacity=".45"/><path d="M150 150 q20 -20 50 -5 q30 15 20 40 q-25 10 -45 -5 q-20 -10 -25 -30Z M215 225 q30 -10 45 10 q5 30 -25 40 q-25 -15 -20 -50Z" fill="#5d7484" opacity=".8"/><path d="M40 330 Q200 230 360 120" fill="none" stroke="#c5d3d8" stroke-width="2.5" stroke-dasharray="7 7"/><path d="M352 112 l18 -6 -8 17 -2 -8Z" fill="#c5d3d8"/>'],
  ['Previdência','PGBL e VGBL para a aposentadoria que você quer, com eficiência tributária e olhar para a sucessão.',
   G(6,['#2c4659','#0c1621'])+'<circle cx="200" cy="300" r="90" fill="#c5d3d8" opacity=".12"/><rect x="130" y="80" width="140" height="14" rx="7" fill="#9fb3c1"/><rect x="130" y="326" width="140" height="14" rx="7" fill="#9fb3c1"/><path d="M148 94 Q148 170 200 210 Q252 170 252 94Z M148 326 Q148 250 200 210 Q252 250 252 326Z" fill="#c5d3d8" opacity=".18" stroke="#c5d3d8" stroke-width="4"/><path d="M168 120 Q200 150 232 120 Q228 170 200 196 Q172 170 168 120Z" fill="#e9dfb8" opacity=".8"/><path d="M162 322 Q200 262 238 322Z" fill="#e9dfb8" opacity=".8"/><line x1="200" y1="200" x2="200" y2="300" stroke="#e9dfb8" stroke-width="2" stroke-dasharray="3 5"/>'],
  ['Família','Sucessão organizada, educação dos filhos e os projetos de quem você ama dentro da mesma conta.',
   G(7,['#2c4659','#0c1621'])+'<circle cx="300" cy="110" r="40" fill="#c5d3d8" opacity=".2"/><path d="M0 330 Q200 300 400 330 V500 H0Z" fill="#15263a"/>'+[[120,1,0],[175,1.25,1],[235,1.3,1],[290,.95,0]].map(([x,s,ad])=>`<g transform="translate(${x} 330) scale(${s})"><circle cx="0" cy="-118" r="14" fill="#9fb3c1"/><path d="M-16 -100 Q0 -108 16 -100 L14 -40 L-14 -40Z" fill="${ad?'#7f95a3':'#9fb3c1'}"/><rect x="-12" y="-42" width="9" height="42" fill="#5d7484"/><rect x="3" y="-42" width="9" height="42" fill="#5d7484"/></g>`).join('')+'<path d="M136 230 Q150 240 160 232 M190 228 Q205 238 220 228 M252 236 Q268 244 280 240" stroke="#9fb3c1" stroke-width="5" fill="none" stroke-linecap="round"/>']
];

const perfis = [
  ['exec','Profissionais liberais e executivos','Renda alta, agenda cheia e pouco tempo para cuidar do próprio dinheiro. Investimentos espalhados, decididos no intervalo entre compromissos.','Um plano claro para a sua renda virar patrimônio, com alguém acompanhando de perto e falando a sua língua. Médicos, advogados, engenheiros, arquitetos, consultores e executivos.'],
  ['empresa','Empresários','Patrimônio da empresa e da família misturados, caixa parado sem estratégia e a sucessão sempre para depois.','Pessoa física e empresa analisadas em conjunto, liquidez planejada e sucessão organizada com o apoio do seu contador e do seu advogado.'],
  ['familia','Famílias','Um patrimônio construído com esforço, que precisa atravessar gerações sem se perder em inventários e decisões no impulso.','Proteção e sucessão organizadas antes de virarem urgência, com a próxima geração preparada e todos sabendo o que fazer.']
];

const frentes = [
  ['Alocação de investimentos','Carteira diversificada, coerente com o seu perfil de investidor (suitability) e com os seus objetivos, revisada periodicamente.'],
  ['Organização de objetivos','Independência financeira, imóvel, educação dos filhos: cada meta com prazo, valor e estratégia própria.'],
  ['Sucessão e proteção','Previdência privada e seguros que podem tornar a transmissão do patrimônio mais simples, sempre com o apoio do seu advogado.'],
  ['Estruturação patrimonial','Holding e organização societária avaliadas com contadores e advogados parceiros e integradas à sua estratégia.'],
  ['Investimentos internacionais','Parte do patrimônio em dólar, com meta e prazo definidos, por fundos no Brasil ou investimentos diretamente no exterior, com atenção à tributação e à sucessão.'],
  ['Alavancagem de objetivos','Crédito e consórcio usados com estratégia para antecipar conquistas sem desmontar a carteira, sujeitos à análise do Safra.']
];

const quiz = [
  ['Não sei dizer','É a resposta mais comum, e já é um bom ponto de partida. Como escrevo no meu livro, a ansiedade se alimenta justamente daquilo que não conseguimos dimensionar. No diagnóstico, fazemos essa conta juntos.'],
  ['Menos de 1 ano','Hoje o padrão da sua família depende quase só da sua renda. Antes de pensar em rentabilidade, o primeiro passo é reserva e proteção.'],
  ['De 1 a 5 anos','Existe uma base, mas ela ainda é sensível a imprevistos. Proteção adequada e um plano de acumulação podem dar a folga que falta.'],
  ['Mais de 5 anos','Você tem uma base sólida. O desafio agora é eficiência: tributação, sucessão e diversificação, para que o patrimônio dure e chegue a quem você ama.']
];

const etapas = [
  ['Diagnóstico','Renda, patrimônio, família, seguros e passivos levantados por completo, junto com o seu perfil de investidor (suitability). O ponto de partida é a sua vida, não o produto.'],
  ['Projeção','O patrimônio projetado ano a ano, com a sua meta de independência financeira e os projetos de vida dentro da conta. Você vê quanto falta ou sobra para o plano fechar.'],
  ['Proteção','Coberturas avaliadas por pessoa, reserva de emergência com meta definida por você e acompanhamento do endividamento.'],
  ['Sucessão','Estimativa do custo de transmitir o patrimônio e das alternativas de planejamento sucessório, sempre com o apoio do seu advogado e contador.'],
  ['Acompanhamento','Plano revisado periodicamente e sempre que a vida muda. Cada versão fica salva, para você ver o que mudou, quando e por quê.']
];

const comum = ['Conversa informal sobre perfil de risco','Produto sugerido sem diagnóstico prévio','Proteção e sucessão tratadas depois','Nenhuma projeção ao longo da vida','Revisão só quando o cliente cobra'];
const comLegado = ['Diagnóstico estruturado antes de qualquer produto','Proteção e custo de sucessão estimados','Projeção do patrimônio ano a ano','Projetos de vida dentro da conta','Plano versionado e revisado'];

const projetos = [
  ['Essencial','Educação dos filhos, troca de imóvel, saúde.'],
  ['Desejo','Viagens recorrentes, veículo, hobbies.'],
  ['Sonho','Casa na praia, período sabático, um projeto pessoal.']
];

const vivo = [
  ['Relatório consolidado','Diagnóstico, riscos, sucessão e projeção em um documento único, para consultar e compartilhar com a família.'],
  ['Versões do plano','Um plano escrito é o melhor antídoto contra a decisão no impulso. Cada revisão fica registrada, e você compara cenários e acompanha a evolução ao longo do tempo.'],
  ['Leitura de mercado','Cenário econômico e alocação por perfil de investidor, atualizados mensalmente com base nas orientações do Safra.']
];

const faq = [
  ['Como funciona a primeira conversa?','É uma reunião sem custo e sem compromisso, no nosso escritório no Galleria Office Park, em Campinas, ou online. Conversamos sobre onde você está hoje, aonde quer chegar e se faz sentido seguirmos juntos. Nenhum produto é oferecido antes de entendermos o seu momento.'],
  ['Existe um valor mínimo para começar?','Não trabalho com uma régua rígida, mas meu modelo foi desenhado para atender clientes de alta renda ou investidores em ascensão elegíveis ao Safra Invest (individualmente ou em grupo familiar) que buscam um acompanhamento integrado de verdade.<br><br>O que realmente faz diferença no nosso trabalho é a visão do todo. Quando olhamos apenas para uma pequena parte da carteira, não conseguimos equilibrar riscos, liquidez e sucessão com eficiência. Por isso, o trabalho ganha tração quando consolidamos a parte relevante dos seus recursos. Na primeira conversa avaliamos juntos se faz sentido para o seu momento.'],
  ['O que é o Legado?','É o método e a plataforma desenvolvidos pela Evyan que reúnem investimentos, metas, proteção e sucessão em uma visão só. É nele que simulamos cenários durante as reuniões e acompanhamos a evolução do seu plano ao longo do tempo.'],
  ['Como funciona o investimento no exterior?','Existem caminhos com exposição internacional aqui no Brasil e caminhos diretamente no exterior, como os do Safra National Bank of New York e do J. Safra Sarasin, que costumam fazer mais sentido para patrimônios maiores. O caminho certo depende dos seus objetivos, do volume a ser internacionalizado e do seu perfil de investidor. <a href="internacional.html">Veja a estratégia internacional</a>.'],
  ['Qual a diferença entre assessor, consultor e gestor?','O assessor de investimento é credenciado pela ANCORD e atua vinculado a uma instituição intermediária, orientando e acompanhando o cliente. O consultor de valores mobiliários e o gestor de carteiras são atividades distintas, com autorizações próprias da CVM. Todas as decisões de investimento são aprovadas por você.'],
  ['Meu dinheiro fica com você?','Não. Seus recursos ficam sempre em uma conta em seu nome, na instituição intermediária. O assessor não recebe, movimenta ou guarda valores de clientes.'],
  ['Como você é remunerado?','Você não me paga honorários. Como assessor de investimentos, sou remunerado pela instituição à qual a Evyan é credenciada (Safra Invest), de acordo com os produtos e serviços contratados. Em geral, essa remuneração é uma parte das taxas e comissões que já fazem parte de cada investimento, e o valor varia de produto para produto. Seguindo as regras de transparência da CVM, você pode pedir esses detalhes sobre qualquer recomendação, e eu explico com clareza.'],
  ['Meus dados ficam protegidos?','Sim. As suas informações são tratadas conforme a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018), com acesso restrito e uso exclusivo para o seu atendimento. Você pode pedir a qualquer momento para consultar, corrigir ou excluir seus dados. Veja a <a href="privacidade.html">Política de Privacidade</a>.'],
  ['Preciso sair do meu banco atual?','Não precisa ser tudo de uma vez. Começamos com um diagnóstico do patrimônio inteiro, inclusive o que está em outras instituições, e definimos juntos como a transição acontece. A mudança pode ser feita em etapas, mas o plano olha desde o início para o todo, porque é isso que permite mostrar resultado.'],
  ['Com que frequência vamos conversar?','Definimos juntos uma rotina de reuniões, geralmente trimestral, além de contato sempre que houver uma mudança relevante na sua vida ou no mercado.']
];

/* ===== Renderização ===== */
const $ = id => document.getElementById(id);
$('comum').innerHTML = comum.map(t => `<li>${t}</li>`).join('');
$('comlegado').innerHTML = comLegado.map(t => `<li>${t}</li>`).join('');
$('projetos').innerHTML = projetos.map(([t,d]) => `<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join('');
$('vivo').innerHTML = vivo.map(([t,d]) => `<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join('');
$('faq-lista').innerHTML = faq.map(([q,a],i) => `<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('');
$('perfis').innerHTML = perfis.map(([i,t,hoje,com]) => `<button class="perfil" type="button" aria-pressed="false">
  <span class="ico">${ico[i]}</span><span class="pt">${t}</span>
  <span class="pf hoje"><small>Hoje</small>${hoje}</span>
  <span class="pf com"><small>Com o plano</small>${com}</span></button>`).join('');
$('frentes').innerHTML = frentes.map(([t,d],i) => `<article class="card frente"><span class="num">0${i+1}</span><h3>${t}</h3><p>${d}</p></article>`).join('');
$('opts').innerHTML = quiz.map(([o],i) => `<button type="button" class="opt" data-i="${i}" aria-pressed="false">${o}</button>`).join('');
$('ano').textContent = new Date().getFullYear();

/* ===== Celular: "ver mais" recolhido e dica de deslizar nos carrosséis ===== */
if (matchMedia('(min-width: 901px)').matches) document.querySelectorAll('details.more:not(.facts-more)').forEach(d => d.open = true);
document.querySelectorAll('.rail').forEach(el => el.insertAdjacentHTML('afterend', '<p class="swipe" aria-hidden="true">Deslize para o lado →</p>'));

/* ===== Celular de acompanhamento: data de hoje e notificações chegando uma a uma =====
   A mais antiga entra primeiro; cada nova aparece no topo, como na tela de bloqueio.
   O ciclo roda enquanto o celular está visível e para quando sai da tela. */
{
  const d = $('ph-date'), list = $('ph-notes');
  if (d) d.textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  if (list) {
    const items = [...list.children].reverse();   // ordem de chegada: ontem → agora
    const max = () => matchMedia('(max-width: 900px)').matches ? 3 : 4;
    let timers = [], running = false;
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const cycle = () => {
      clear();
      list.innerHTML = '';
      const seq = items.slice(-max());
      seq.forEach((li, k) => timers.push(setTimeout(() => {
        const n = li.cloneNode(true); n.classList.add('arrive');
        list.prepend(n);
      }, 700 + k * 1600)));
      timers.push(setTimeout(() => list.classList.add('fade'), 700 + seq.length * 1600 + 3500));
      timers.push(setTimeout(() => { list.classList.remove('fade'); if (running) cycle(); }, 700 + seq.length * 1600 + 4300));
    };
    const start = () => { if (!running) { running = true; cycle(); } };
    const stop = () => { running = false; clear(); list.classList.remove('fade'); list.innerHTML = ''; items.slice(-max()).reverse().forEach(li => list.append(li.cloneNode(true))); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es[0].isIntersecting ? start() : stop(), { threshold: .25 }).observe(list.closest('.phone') || list);
    } else start();
  }
}

/* ===== Método Legado: trilha interativa, uma etapa por vez ===== */
{
  const L = 'class="ln" pathLength="1"';
  const arts = [
    // Diagnóstico: lupa sobre documento
    `<rect ${L} x="22" y="16" width="56" height="74" rx="6"/><path ${L} d="M32 34h36M32 46h28M32 58h20"/><circle ${L} cx="70" cy="70" r="20"/><path ${L} d="M84 84l18 18"/>`,
    // Projeção: gráfico com linha subindo
    `<path ${L} d="M18 100H104M18 100V18"/><path ${L} d="M24 90C42 86 50 74 62 64S86 40 102 28"/><circle ${L} cx="102" cy="28" r="5"/><path ${L} d="M40 100V88M60 100V72M80 100V54" opacity=".5"/>`,
    // Proteção: escudo com check
    `<path ${L} d="M60 14L96 28V58C96 82 80 98 60 106C40 98 24 82 24 58V28Z"/><path ${L} d="M44 60L56 72L78 48"/>`,
    // Sucessão: árvore com três copas
    `<path ${L} d="M60 106V58M60 76L38 56M60 68L84 48M42 106H78"/><circle ${L} cx="34" cy="48" r="11"/><circle ${L} cx="88" cy="40" r="13"/><circle ${L} cx="60" cy="34" r="15"/>`,
    // Acompanhamento: ciclo contínuo com relógio
    `<path ${L} d="M94 60A34 34 0 1 1 80 32"/><path ${L} d="M80 18L82 33L67 36"/><path ${L} d="M60 42V60L72 68"/>`
  ];
  const stops = $('tr-stops'), fill = $('tr-fill'), art = $('tr-art'), body = $('tr-body');
  stops.innerHTML = etapas.map(([t], i) => `<li><button type="button" role="tab" class="tr-stop" data-i="${i}" aria-selected="${!i}"><span class="tr-dot">${i + 1}</span><span class="tr-lab">${t}</span></button></li>`).join('');
  const btns = [...stops.querySelectorAll('.tr-stop')];
  let cur = -1, timer = null, seen = false;
  const show = i => {
    i = (i + etapas.length) % etapas.length;
    if (i === cur) return;
    cur = i;
    btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.classList.toggle('done', k < i); });
    fill.style.width = `${(i / (etapas.length - 1)) * 100}%`;
    $('tr-n').textContent = `Etapa ${i + 1} de ${etapas.length}`;
    $('tr-t').textContent = etapas[i][0];
    $('tr-d').textContent = etapas[i][1];
    $('tr-next').textContent = i === etapas.length - 1 ? 'Recomeçar ↺' : 'Próxima etapa →';
    $('tr-prev').disabled = i === 0;
    art.innerHTML = arts[i];
    body.classList.remove('in'); void body.offsetWidth; body.classList.add('in');
    art.classList.remove('draw'); void art.getBoundingClientRect(); art.classList.add('draw');
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const go = i => { stop(); show(i); };
  show(0);
  stops.addEventListener('click', e => { const b = e.target.closest('.tr-stop'); if (b) go(+b.dataset.i); });
  $('tr-next').addEventListener('click', () => go(cur + 1));
  $('tr-prev').addEventListener('click', () => go(cur - 1));
  stops.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { go(cur + 1); btns[cur].focus(); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(cur - 1); btns[cur].focus(); e.preventDefault(); }
  });
  // deslizar o dedo no cartão troca de etapa
  let x0 = null;
  const panel = $('tr-panel');
  panel.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  panel.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
  });
  // avança sozinha enquanto está na tela, até a pessoa interagir
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      if (es[0].isIntersecting) {
        if (!seen) { seen = true; show(0); art.classList.remove('draw'); void art.getBoundingClientRect(); art.classList.add('draw'); }
        if (!timer && seen !== 'user') timer = setInterval(() => show(cur + 1), 5500);
      } else stop();
    }, { threshold: .45 }).observe($('trail'));
  }
  ['click', 'touchstart', 'keydown'].forEach(ev => $('trail').addEventListener(ev, () => { seen = 'user'; stop(); }, { passive: true }));
}

/* ===== Perfis: Hoje × Com o plano (toque alterna) ===== */
document.querySelectorAll('.perfil').forEach(b => b.addEventListener('click', () => {
  const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on);
}));

/* ===== Autoavaliação ===== */
$('opts').addEventListener('click', e => {
  const b = e.target.closest('.opt'); if (!b) return;
  document.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === b));
  $('answer').textContent = quiz[b.dataset.i][1];
  $('quiz-cta').hidden = false;
});

/* ===== Seu plano: oito frentes com ilustração ===== */
{
  const sc = $('scenes'), tabs = $('ptabs'), bars = $('bars');
  // Fotos reais (img/plano-*.jpg, tratadas no tom do site). Frentes sem foto usam a ilustração.
  const fotos = { 'Banco':'banco', 'Corretora':'corretora', 'Seguros':'seguros', 'Empresa':'empresa', 'Imóveis':'imoveis', 'Exterior':'exterior', 'Previdência':'previdencia', 'Família':'familia' };
  // Corretora tem uma versão larga (foto inteira) para o computador
  const mqL = matchMedia('(min-width: 901px)'); let larga = mqL.matches;
  mqL.addEventListener && mqL.addEventListener('change', e => { larga = e.matches; const im = sc.querySelector('[data-f=corretora]'); if (im) im.src = `img/plano-corretora${larga?'-larga':''}.jpg?v=3`; });
  sc.innerHTML = areas.map(([t,,svg],i) => fotos[t]
    ? `<img class="scene${i?'':' on'}" src="img/plano-${fotos[t]}${fotos[t]==='corretora'&&larga?'-larga':''}.jpg?v=3" data-f="${fotos[t]}" width="900" height="1125" alt="" ${i?'loading="lazy" ':''}decoding="async">`
    : `<svg class="scene${i?'':' on'}" viewBox="0 0 400 500" preserveAspectRatio="xMidYMin slice">${svg}</svg>`).join('');
  tabs.innerHTML = areas.map(([t],i) => `<button type="button" role="tab" class="ptab" aria-selected="${!i}" data-i="${i}"><small>0${i+1}</small>${t}</button>`).join('');
  bars.innerHTML = areas.map((_,i) => `<i class="${i?'':'on'}"></i>`).join('');
  let cur = 0, timer = null;
  const show = i => {
    cur = (i + areas.length) % areas.length;
    sc.querySelectorAll('.scene').forEach((s,k) => s.classList.toggle('on', k === cur));
    tabs.querySelectorAll('.ptab').forEach((b,k) => b.setAttribute('aria-selected', k === cur));
    bars.querySelectorAll('i').forEach((b,k) => b.classList.toggle('on', k === cur));
    $('stage-n').textContent = `0${cur+1} / 0${areas.length}`;
    $('stage-t').textContent = areas[cur][0];
    $('stage-d').textContent = areas[cur][1];
  };
  show(0);
  const stop = () => { clearInterval(timer); timer = null; };
  const auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (auto) timer = setInterval(() => show(cur + 1), 4500);
  tabs.addEventListener('click', e => { const b = e.target.closest('.ptab'); if (b) { stop(); show(+b.dataset.i); } });
  tabs.addEventListener('mouseover', e => { const b = e.target.closest('.ptab'); if (b && matchMedia('(hover:hover)').matches) { stop(); show(+b.dataset.i); } });
  tabs.addEventListener('keydown', e => {
    if (['ArrowDown','ArrowRight'].includes(e.key)) { stop(); show(cur + 1); tabs.children[cur].focus(); e.preventDefault(); }
    if (['ArrowUp','ArrowLeft'].includes(e.key)) { stop(); show(cur - 1); tabs.children[cur].focus(); e.preventDefault(); }
  });
}

/* ===== Botão flutuante ===== */
$('float-x').addEventListener('click', () => {
  $('float').classList.add('min');
  try { sessionStorage.setItem('floatMin','1'); } catch {}
});
try { if (sessionStorage.getItem('floatMin')) $('float').classList.add('min'); } catch {}

/* ===== Livro 3D: arrastar, setas e botões ===== */
{
  const wrap = $('book3d'), b3 = $('b3'), flip = $('flip');
  let ang = -24, start = 0, x0 = 0;
  const set = a => { ang = a; b3.style.setProperty('--ry', a + 'deg');
    const back = Math.cos(a * Math.PI / 180) < 0;
    flip.textContent = back ? 'Ver a capa' : 'Ver a contracapa'; };
  set(ang);
  flip.addEventListener('click', () => set(ang + 180));
  wrap.addEventListener('pointerdown', e => { wrap.setPointerCapture(e.pointerId); wrap.classList.add('dragging'); x0 = e.clientX; start = ang; });
  wrap.addEventListener('pointermove', e => { if (!wrap.classList.contains('dragging')) return; const dx = e.clientX - x0; set(start + dx * .6); });
  const end = () => wrap.classList.remove('dragging');
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
  b3.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { set(ang - 30); e.preventDefault(); }
    if (e.key === 'ArrowRight') { set(ang + 30); e.preventDefault(); }
  });
  const dlg = $('backdlg');
  $('zoom').addEventListener('click', () => { if (dlg.showModal) dlg.showModal(); else window.open('img/livro-contracapa-grande.jpg'); });
  $('dlgx').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}

/* ===== Rubrica: traçado revelado ao entrar na tela ===== */
const sign = document.querySelector('.sign');
if (sign && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  sign.classList.add('draw');
  const signObs = new IntersectionObserver(es => {
    if (es[0].isIntersecting) { sign.classList.add('drawn'); signObs.disconnect(); }
  }, { threshold: .6 });
  signObs.observe(sign);
}

/* ===== Menu: destaca a seção visível ===== */
{
  const links = [...document.querySelectorAll('.nav .links a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const spyObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { links.forEach(a => a.classList.remove('active')); map.get(e.target.id)?.classList.add('active'); }
  }), { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((a, id) => { const sec = document.getElementById(id); if (sec) spyObs.observe(sec); });
}

/* ===== Menu mobile ===== */
const burger = $('burger'), menu = $('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => {
  if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
});

/* ===== Formulário =====
   FORM_MODE = 'whatsapp': o site está no GitHub Pages, que não recebe formulários.
     O envio abre o WhatsApp do Thiago com os dados já escritos na mensagem.
   FORM_MODE = 'netlify': use se o site for para o Netlify. O envio vai para o Netlify Forms
     e chega no e-mail configurado no painel (Site configuration > Notifications). */
const FORM_MODE = 'whatsapp';
const WHATS = '5511996454408';
const form = $('form'), status = $('status');
if (FORM_MODE !== 'whatsapp') $('form-hint')?.remove();
form.addEventListener('submit', async e => {
  e.preventDefault();
  const obrig = ['nome','email','lgpd'].map($);
  let ok = true;
  obrig.forEach(el => {
    const valido = el.type === 'checkbox' ? el.checked : el.value.trim() && el.checkValidity();
    el.classList.toggle('err', !valido);
    if (!valido) ok = false;
  });
  if (!ok) { status.textContent = 'Preencha nome, e-mail válido e autorize o contato.'; return; }
  const v = id => $(id).value.trim();
  const esc = t => t.replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const primeiro = esc(v('nome').split(' ')[0]);
  const botao = (url, txt) => `<a class="btn wa-btn" href="${url}" target="_blank" rel="noopener">${txt}</a>`;

  if (FORM_MODE === 'whatsapp') {
    const linhas = ['Olá, Thiago! Vim pelo seu site e quero agendar uma conversa.', '', `Nome: ${v('nome')}`, `E-mail: ${v('email')}`];
    if (v('tel')) linhas.push(`Telefone: ${v('tel')}`);
    linhas.push(`Perfil: ${v('perfil')}`);
    if (v('msg')) linhas.push(`Mensagem: ${v('msg')}`);
    const url = `https://wa.me/${WHATS}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(url, '_blank');   // com 'noopener' o retorno é sempre null; aqui não redirecionamos a página
    status.innerHTML = `<span>Obrigado, ${primeiro}. Sua mensagem está pronta no WhatsApp, é só enviar. Se a janela não abriu:</span>${botao(url, 'Clique aqui para falar comigo agora pelo WhatsApp')}`;
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true; status.textContent = 'Enviando...';
  try {
    const r = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
    if (!r.ok) throw new Error(r.status);
    status.textContent = `Obrigado, ${v('nome').split(' ')[0]}. Retorno em até um dia útil.`;
    form.reset();
  } catch {
    status.innerHTML = `<span>Não foi possível enviar agora.</span>${botao(`https://wa.me/${WHATS}?text=${encodeURIComponent('Olá, Thiago! Vim pelo seu site e quero agendar uma conversa.')}`, 'Clique aqui para falar comigo agora pelo WhatsApp')}`;
  } finally { btn.disabled = false; }
});

/* ===== Balão do WhatsApp: aparece só depois que a pessoa passa da primeira tela ===== */
{
  const fl = document.getElementById('float');
  if (fl && !fl.classList.contains('min')) {
    fl.classList.add('early');
    const chk = () => { if (scrollY > innerHeight * 0.8) { fl.classList.remove('early'); removeEventListener('scroll', chk); } };
    addEventListener('scroll', chk, { passive: true }); chk();
  }
}

/* ===== Balão do WhatsApp: recolhe sozinho (6 s no celular, 10 s no computador) e some enquanto o painel "Seu plano" está na tela ===== */
{
  const fl = document.getElementById('float');
  if (fl) {
    const ms = matchMedia('(max-width: 700px)').matches ? 6000 : 10000;
    const arm = () => setTimeout(() => fl.classList.add('tucked'), ms);
    if (!fl.classList.contains('early')) arm();
    else new MutationObserver((m, o) => { if (!fl.classList.contains('early')) { o.disconnect(); arm(); } }).observe(fl, { attributes: true, attributeFilter: ['class'] });
    const pq = document.getElementById('para-quem');
    if (pq && 'IntersectionObserver' in window) new IntersectionObserver(es => fl.classList.toggle('hush', es[0].isIntersecting), { rootMargin: '0px 0px -35% 0px' }).observe(pq);
  }
}

/* ===== Links externos sempre em nova aba (também os criados depois por script) ===== */
{
  const ext = a => { if (/^https?:/i.test(a.getAttribute("href") || "") && a.host !== location.host) { a.target = "_blank"; a.rel = "noopener"; } };
  document.querySelectorAll("a[href]").forEach(ext);
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("a[href]"); if (a) ext(a); }, true);
}
}
