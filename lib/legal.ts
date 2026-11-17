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
  versao: "Versão 2.0 · Atualizada em 15/11/2026",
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
        "A Naturê é uma vitrine de cosméticos de origem natural, com atendimento pessoal feito pela consultora Rose. Esta política explica como tratamos os seus dados quando você usa o site ou é atendida pela Rose.",
        "A responsável pelos seus dados é a Naturê, por meio da consultora Rose. Para falar sobre os seus dados, use o WhatsApp indicado no rodapé do site.",
      ],
    },
    {
      numero: "02",
      titulo: "Quais dados coletamos",
      paragrafos: [
        "Quando você preenche o formulário “Quer ser atendida pela Rose?”, guardamos seu nome, seu WhatsApp, a observação que você escrever (se escrever), o aceite para receber contato e a data e a hora do envio.",
        "Quando a Rose atende você, ela registra no painel dela seu nome, seu WhatsApp, observações do atendimento, se o cadastro veio do site ou foi feito por ela, e o histórico dos seus pedidos: produto, quantidade, data do pedido e a data prevista do lembrete de recompra.",
      ],
    },
    {
      numero: "03",
      titulo: "Para que usamos",
      paragrafos: [
        "Usamos esses dados para a Rose falar com você pelo WhatsApp, indicar os produtos certos para a sua pele e avisar na hora certa de repor.",
        "Esse contato é feito pessoalmente pela Rose. O sistema não envia mensagens automáticas.",
      ],
    },
    {
      numero: "04",
      titulo: "Qual é a base legal",
      paragrafos: [
        "Só tratamos seus dados com o seu consentimento: o aceite que você dá no formulário do site, ou o aceite que a Rose confirma quando cadastra uma cliente atendida pessoalmente.",
        "Você pode retirar esse consentimento quando quiser, como explicamos em “Seus direitos”.",
      ],
    },
    {
      numero: "05",
      titulo: "Onde guardamos seus dados",
      paragrafos: [
        "Seus dados ficam guardados em banco de dados do Google (Firebase/Firestore). O acesso ao painel é restrito à consultora, com login e senha.",
        "Não vendemos nem compartilhamos seus dados com terceiros para fins de propaganda.",
        "No navegador do site, guardamos só o necessário para impedir o reenvio do formulário antes de 30 segundos. No painel, o navegador da consultora guarda a sessão de login dela.",
      ],
    },
    {
      numero: "06",
      titulo: "Por quanto tempo guardamos",
      paragrafos: [
        "Guardamos seus dados enquanto você mantiver relacionamento com a Rose. Se você pedir a exclusão, apagamos suas informações e o seu histórico de pedidos.",
      ],
    },
    {
      numero: "07",
      titulo: "Seus direitos",
      paragrafos: [
        "Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir, diretamente à Rose pelo WhatsApp indicado no site: a confirmação de que temos seus dados, o acesso a eles, a correção, a exclusão e a retirada do seu consentimento.",
        "A Rose consegue editar e excluir seus dados e o histórico de pedidos pelo painel, a qualquer momento que você pedir.",
      ],
    },
    {
      numero: "08",
      titulo: "Contato e mudanças",
      paragrafos: [
        "Para exercer seus direitos ou tirar dúvidas, fale com a Rose pelo WhatsApp indicado no site.",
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
