import { Target, TrendingUp, Users, MapPin, Heart, Briefcase, Pizza, Gift, Truck, Camera } from 'lucide-react';
import { Objective, ContentPillar, Campaign, WeeklyTask, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'objectives', label: 'Objetivos' },
  { id: 'audience', label: 'Público' },
  { id: 'content', label: 'Conteúdo' },
  { id: 'traffic', label: 'Tráfego' },
  { id: 'calendar', label: 'Calendário' },
  { id: 'partners', label: 'Parcerias' },
];

export const OBJECTIVES: Objective[] = [
  {
    title: "Consolidar a Marca",
    meta: "Posicionar como 'A Casa da Pizza Quadrada' em Assis Chateaubriand.",
    strategy: "Comunicação visual forte destacando diferenciais (formato, bordas, sabor).",
    icon: Target
  },
  {
    title: "Aumentar Delivery",
    meta: "Impulsionar pedidos online e fortalecer canal de vendas.",
    strategy: "Campanhas de tráfego pago e promoções exclusivas para WhatsApp/Apps.",
    icon: TrendingUp
  },
  {
    title: "Lotar o Rodízio",
    meta: "Maximizar lotação, especialmente aos finais de semana.",
    strategy: "Isca de 'Aniversariantes' e incentivo a reservas de grandes grupos.",
    icon: Users
  }
];

export const AUDIENCE_DATA = {
  geo: "Assis Chateaubriand (Raio 3-5km do centro)",
  profiles: [
    { label: "Famílias", icon: Users, desc: "Buscam praticidade e sabor." },
    { label: "Grupos de Amigos", icon: Heart, desc: "Lazer e socialização." },
    { label: "Casais Jovens", icon: Heart, desc: "Refeições rápidas e saborosas." },
    { label: "Trabalhadores", icon: Briefcase, desc: "Solução rápida para almoço/jantar." }
  ]
};

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    title: "O Diferencial Quadrado",
    subtitle: "Produto",
    concept: "Mais recheio, borda crocante e design único.",
    items: [
      "Reels/Stories: Saindo do forno, foco na crocância.",
      "Close-ups: Destaque para o recheio generoso.",
      "Carrossel: Comparativo Quadrada vs. Redonda."
    ],
    color: "bg-red-50"
  },
  {
    title: "Isca do Aniversariante",
    subtitle: "Social",
    concept: "Venha comemorar seu aniversário na La Bella!",
    items: [
      "Promo: Aniversariante não paga (com 10 amigos).",
      "Prova Social: Reposts de clientes comemorando.",
      "Interativo: Enquetes sobre sabores para festas."
    ],
    color: "bg-yellow-50"
  },
  {
    title: "Delivery e Promoções",
    subtitle: "Venda Direta",
    concept: "Conveniência e ofertas irresistíveis.",
    items: [
      "Unboxing: Embalagem + Brinde (Sobremesa/Bebida).",
      "Carrossel: Promoções semanais e sabor surpresa.",
      "Stories: Link direto para WhatsApp."
    ],
    color: "bg-orange-50"
  },
  {
    title: "Bastidores e Humanização",
    subtitle: "Conexão",
    concept: "Quem faz a mágica acontecer.",
    items: [
      "Bastidores: Preparação das pizzas e ambiente.",
      "Equipe: Apresentação dos funcionários.",
      "Feedback: Repost de avaliações 5 estrelas."
    ],
    color: "bg-slate-50"
  }
];

export const CAMPAIGNS: Campaign[] = [
  {
    title: "Campanha 1: Delivery WhatsApp",
    objective: "Direcionar tráfego e facilitar pedidos.",
    creative: "Foto de pizza quadrada + Borda recheada + Sobremesa Grátis.",
    segmentation: "Raio 3-5km. Famílias e Jovens.",
    schedule: "18h00 às 22h30",
    cta: "Peça agora e ganhe sabor extra!"
  },
  {
    title: "Campanha 2: Aniversariantes",
    objective: "Reservas para rodízio e grandes grupos.",
    creative: "Grupo celebrando. Destaque: Aniversariante não paga.",
    segmentation: "Aniversariantes do Mês (Facebook Ads).",
    cta: "Marque seu amigo e venha comemorar!"
  }
];

export const WEEKLY_CALENDAR: WeeklyTask[] = [
  { day: "Segunda", category: "Engajamento", description: "Enquete Stories: Qual pizza para começar a semana?" },
  { day: "Terça", category: "Produto", description: "Foto detalhada: Pizza Premium com borda recheada." },
  { day: "Quarta", category: "Promoção", description: "Dia de pedir em casa! Compre e ganhe sabor extra." },
  { day: "Quinta", category: "Social", description: "Repost de clientes/aniversariantes. Chamada para reservas." },
  { day: "Sexta", category: "Hard Sell", description: "Reels 'Saindo do Forno' + Link WhatsApp explícito." },
  { day: "Sábado", category: "Institucional", description: "Bastidores: Casa cheia e equipe trabalhando." },
  { day: "Domingo", category: "Promoção", description: "Descanso da família: Deixe a La Bella cozinhar." },
];
