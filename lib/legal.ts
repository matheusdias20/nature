export type SecaoLegal = {
  numero: string;
  titulo: string;
  paragrafos: string[];
};

export type DocumentoLegalDados = {
  etiqueta: string;
  titulo: string;
  subtitulo: string;
  versao: string;
  secoes: SecaoLegal[];
  linkOutroDocumento: {
    href: string;
    rotulo: string;
  };
  aviso: {
    destaque: string;
    texto: string;
  };
};

export const privacidadeLegal: DocumentoLegalDados = {
  etiqueta: "Legal",
  titulo: "Política de privacidade",
  subtitulo: "Como cuidamos dos seus dados.",
  versao: "Versão 1.0 · Atualizada em 12/11/2026",
  linkOutroDocumento: {
    href: "/termos",
    rotulo: "Ver termos de uso",
  },
  aviso: {
    destaque: "Projeto de demonstração.",
    texto:
      "Este site foi criado para fins acadêmicos. Os produtos, a consultora e os dados exibidos são fictícios, e nenhum cadastro é usado fora do ambiente de demonstração.",
  },
  secoes: [
    {
      numero: "01",
      titulo: "Quem somos",
      paragrafos: [
        "A Naturê é uma vitrine de cosméticos de origem natural com atendimento pessoal feito pela consultora Rose. Esta política explica como cuidamos dos seus dados quando você usa este site.",
      ],
    },
    {
      numero: "02",
      titulo: "Quais dados coletamos",
      paragrafos: [
        "Ao preencher o formulário “Quer ser atendida pela Rose?”, coletamos seu nome e seu número de WhatsApp.",
        "Depois que você é atendida, a consultora pode registrar também suas observações de pele, os produtos que você pediu e as datas dos pedidos, para avisar na hora certa de repor.",
      ],
    },
    {
      numero: "03",
      titulo: "Para que usamos",
      paragrafos: [
        "Usamos seus dados somente para falar com você sobre os produtos da Naturê, indicar o que combina com a sua pele e lembrar você da recompra.",
        "Não usamos seus dados para outros fins e não enviamos mensagens automáticas.",
      ],
    },
    {
      numero: "04",
      titulo: "Com quem compartilhamos",
      paragrafos: [
        "Não vendemos nem compartilhamos seus dados com terceiros para fins de propaganda.",
        "Os dados ficam guardados em serviços de infraestrutura usados para publicar o site e armazenar as informações, que seguem padrões de segurança do mercado.",
      ],
    },
    {
      numero: "05",
      titulo: "Por quanto tempo guardamos",
      paragrafos: [
        "Guardamos seus dados enquanto você quiser ser atendida. Se pedir a exclusão, apagamos suas informações do sistema.",
      ],
    },
    {
      numero: "06",
      titulo: "Seus direitos",
      paragrafos: [
        "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir a confirmação de que tratamos seus dados, o acesso a eles, a correção, a exclusão e a revogação do seu consentimento a qualquer momento.",
      ],
    },
    {
      numero: "07",
      titulo: "Segurança",
      paragrafos: [
        "O acesso às informações das clientes é restrito à consultora, com login e senha. A página pública não mostra dados de nenhuma cliente.",
      ],
    },
    {
      numero: "08",
      titulo: "Contato e mudanças",
      paragrafos: [
        "Para exercer seus direitos, fale com a Rose pelo WhatsApp indicado no site.",
        "Se esta política mudar, a nova versão e a data ficam no topo desta página.",
      ],
    },
  ],
};

export const termosLegal: DocumentoLegalDados = {
  etiqueta: "Legal",
  titulo: "Termos de uso",
  subtitulo: "Regras simples para usar o site.",
  versao: "Versão 1.0 · Atualizada em 12/11/2026",
  linkOutroDocumento: {
    href: "/privacidade",
    rotulo: "Ver política de privacidade",
  },
  aviso: {
    destaque: "Projeto de demonstração.",
    texto:
      "Este site foi criado para fins acadêmicos. Os produtos, a consultora e os dados exibidos são fictícios, e nenhum cadastro é usado fora do ambiente de demonstração.",
  },
  secoes: [
    {
      numero: "01",
      titulo: "Sobre o site",
      paragrafos: [
        "Este site apresenta os produtos da Naturê e permite que você peça atendimento da consultora Rose. Ao usar o site, você concorda com estes termos.",
      ],
    },
    {
      numero: "02",
      titulo: "Como funciona o atendimento",
      paragrafos: [
        "Ao enviar seu nome e WhatsApp, a Rose entra em contato para indicar os produtos ideais para a sua pele. O contato é pessoal e feito por ela, sem envio automático de mensagens.",
      ],
    },
    {
      numero: "03",
      titulo: "Produtos, preços e pedidos",
      paragrafos: [
        "Os produtos e preços exibidos no site são informativos e podem mudar. O pedido só é confirmado diretamente com a consultora, que combina com você a forma de pagamento e de entrega.",
        "O site não realiza vendas nem pagamentos online.",
      ],
    },
    {
      numero: "04",
      titulo: "Cadastro e dados",
      paragrafos: [
        "As informações que você envia são tratadas conforme a Política de privacidade. Informe dados verdadeiros e que sejam seus.",
      ],
    },
    {
      numero: "05",
      titulo: "Uso adequado",
      paragrafos: [
        "Use o site apenas para conhecer os produtos e pedir atendimento. Não tente acessar áreas restritas, enviar conteúdo ofensivo ou prejudicar o funcionamento do site.",
      ],
    },
    {
      numero: "06",
      titulo: "Imagens e conteúdo",
      paragrafos: [
        "As imagens do site são ilustrativas, geradas por inteligência artificial, e podem diferir do produto real. A marca, o logo e os textos da Naturê não podem ser copiados sem autorização.",
      ],
    },
    {
      numero: "07",
      titulo: "Limitação de responsabilidade",
      paragrafos: [
        "As dicas de cuidado são informações gerais e não substituem a orientação de um profissional de saúde. Em caso de alergia ou reação, pare de usar o produto e procure atendimento.",
      ],
    },
    {
      numero: "08",
      titulo: "Mudanças e contato",
      paragrafos: [
        "Podemos atualizar estes termos. A versão e a data ficam no topo desta página.",
        "Dúvidas? Fale com a Rose pelo WhatsApp indicado no site.",
      ],
    },
  ],
};
