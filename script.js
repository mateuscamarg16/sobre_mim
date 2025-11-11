const navLinks = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");
const yearBadge = document.getElementById("year");
const languageButtons = document.querySelectorAll(".language-option");
const textNodes = document.querySelectorAll("[data-i18n]");
const attrNodes = document.querySelectorAll("[data-i18n-attr]");

const translations = {
  pt: {
    nav: {
      about: "Sobre",
      skills: "Habilidades",
      experience: "Experiência",
      contact: "Contato",
    },
    languageSwitch: {
      label: "Selecionar idioma",
    },
    hero: {
      tag: "Back-End Developer",
      heading: "Transformo ideias em experiências digitais envolventes.",
      subtext:
        "Tenho 21 anos e estudo ADS. Estou em busca de conhecimento e novos aprendizados constantemente.",
      primaryCta: "Vamos conversar",
      secondaryCta: "Ver projetos",
    },
    status: {
      available: "Disponível para novas oportunidades",
    },
    about: {
      title: "Sobre mim",
      description:
        "Sou estudante de Análise e Desenvolvimento de Sistemas, tenho 21 anos e estou sempre buscando aprender algo novo. Sou muito determinado em tudo o que eu faço e não desisto até chegar onde quero. O que mais me atrai na tecnologia é a inovação dia após dia.",
      locationLabel: "Localização",
      locationValue: "São Paulo, Brasil",
      availabilityLabel: "Disponibilidade",
      availabilityValue: "Aberto(a) para propostas",
      languagesLabel: "Idiomas",
      languagesValue: "Português, Inglês",
    },
    skills: {
      title: "Habilidades",
    },
    skill: {
      python: "Python",
      javascript: "JavaScript",
      communication: "Comunicação",
      teamwork: "Trabalho em equipe",
      css: "CSS",
      html: "HTML",
      sql: "SQL",
      awsAi: "AWS AI Practitioner",
    },
    experience: {
      title: "Experiência profissional",
      description:
        "Destaque projetos e conquistas que mostram sua evolução na carreira.",
      item1: {
        date: "Out 2025 — Atual",
        title: "Alest Consultoria • Estágio em Desenvolvimento Back End",
      },
      item2: {
        date: "Ago 2025 — Out 2025",
        title: "P4 Negócios Imobiliários • Analista de crédito júnior",
        point1:
          "Responsável pela análise de documentação e dados financeiros para concessão de crédito.",
        point2:
          "Desenvolvimento de planilhas em Excel com fórmulas e tabelas dinâmicas para organizar informações.",
        point3:
          "Apoio em automações simples com Python e SQL para consultas e relatórios.",
      },
      item3: {
        date: "Abr 2025 — Ago 2025",
        title: "P4 Negócios Imobiliários • Assistente de crédito",
        point1:
          "Atendimento presencial em São Paulo, suporte à equipe comercial e organização de processos de crédito e documentação para análise de crédito.",
      },
      item4: {
        date: "Abr 2023 — Mai 2024",
        title: "Solví Essencis Ambiental • Auxiliar de escritório",
        point1:
          "Criação de relatórios gerenciais e organização de bancos de dados internos.",
        point2:
          "Suporte administrativo com Pacote Office e controles em Excel.",
        point3:
          "Organização de processos e fluxo de informações da equipe.",
      },
      item5: {
        date: "Set 2021 — Mar 2023",
        title: "Solví Essencis Ambiental • Aprendiz",
        point1:
          "Digitalização de documentos e auxílio nos processos administrativos em geral.",
      },
    },
    contact: {
      title: "Vamos criar algo juntos?",
      description:
        "Preencha o formulário abaixo e entrarei em contato o quanto antes!",
      emailLabel: "Seu e-mail",
      emailPlaceholder: "seu.email@exemplo.com",
      subjectLabel: "Assunto",
      subjectPlaceholder: "Digite o assunto",
      messageLabel: "Mensagem",
      messagePlaceholder: "Digite sua mensagem",
      submitBtn: "Enviar mensagem",
    },
    footer: {
      copy: "Mateus Camargo Faria. Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      contact: "Contact",
    },
    languageSwitch: {
      label: "Select language",
    },
    hero: {
      tag: "Back-End Developer",
      heading: "I turn ideas into engaging digital experiences.",
      subtext:
        "I’m 21 and studying Systems Analysis and Development. I’m constantly pursuing knowledge and new learnings.",
      primaryCta: "Let's talk",
      secondaryCta: "See projects",
    },
    status: {
      available: "Available for new opportunities",
    },
    about: {
      title: "About me",
      description:
        "I’m a Systems Analysis and Development student, 21 years old, always looking to learn something new. I’m very determined in everything I do and don’t stop until I reach my goals. What attracts me most to technology is the day-to-day innovation.",
      locationLabel: "Location",
      locationValue: "São Paulo, Brazil",
      availabilityLabel: "Availability",
      availabilityValue: "Open to new opportunities",
      languagesLabel: "Languages",
      languagesValue: "Portuguese, English",
    },
    skills: {
      title: "Skills",
    },
    skill: {
      python: "Python",
      javascript: "JavaScript",
      communication: "Communication",
      teamwork: "Teamwork",
      css: "CSS",
      html: "HTML",
      sql: "SQL",
      awsAi: "AWS AI Practitioner",
    },
    experience: {
      title: "Professional experience",
      description:
        "Highlight projects and achievements that show your growth.",
      item1: {
        date: "Oct 2025 — Present",
        title: "Alest Consultoria • Back-End Development Intern",
      },
      item2: {
        date: "Aug 2025 — Oct 2025",
        title: "P4 Negócios Imobiliários • Junior Credit Analyst",
        point1:
          "Responsible for reviewing documentation and financial data for credit approval.",
        point2:
          "Built Excel spreadsheets with formulas and pivot tables to structure insights.",
        point3:
          "Assisted with lightweight Python and SQL automations for queries and reports.",
      },
      item3: {
        date: "Apr 2025 — Aug 2025",
        title: "P4 Negócios Imobiliários • Credit Assistant",
        point1:
          "On-site service in São Paulo, supporting the commercial team and organizing credit processes and documentation for credit analysis.",
      },
      item4: {
        date: "Apr 2023 — May 2024",
        title: "Solví Essencis Ambiental • Office Assistant",
        point1:
          "Produced management reports and organized internal databases.",
        point2:
          "Provided administrative support using Microsoft Office and Excel trackers.",
        point3:
          "Coordinated processes and team information flow.",
      },
      item5: {
        date: "Sep 2021 — Mar 2023",
        title: "Solví Essencis Ambiental • Apprentice",
        point1:
          "Digitizing documents and supporting general administrative processes.",
      },
    },
    contact: {
      title: "Shall we create something together?",
      description:
        "Fill out the form below and I'll get back to you as soon as possible!",
      emailLabel: "Your email",
      emailPlaceholder: "your.email@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Enter the subject",
      messageLabel: "Message",
      messagePlaceholder: "Enter your message",
      submitBtn: "Send message",
    },
    footer: {
      copy: "Mateus Camargo Faria. All rights reserved.",
    },
  },
  es: {
    nav: {
      about: "Sobre mí",
      skills: "Habilidades",
      experience: "Experiencia",
      contact: "Contacto",
    },
    languageSwitch: {
      label: "Seleccionar idioma",
    },
    hero: {
      tag: "Back-End Developer",
      heading: "Transformo ideas en experiencias digitales cautivadoras.",
      subtext:
        "Tengo 21 años y estudio ADS. Estoy en constante búsqueda de conocimiento y nuevos aprendizajes.",
      primaryCta: "Hablemos",
      secondaryCta: "Ver proyectos",
    },
    status: {
      available: "Disponible para nuevas oportunidades",
    },
    about: {
      title: "Sobre mí",
      description:
        "Soy estudiante de Análisis y Desarrollo de Sistemas, tengo 21 años y siempre busco aprender algo nuevo. Soy muy determinado en todo lo que hago y no descanso hasta alcanzar lo que quiero. Lo que más me atrae de la tecnología es la innovación día tras día.",
      locationLabel: "Ubicación",
      locationValue: "São Paulo, Brasil",
      availabilityLabel: "Disponibilidad",
      availabilityValue: "Abierto(a) a propuestas",
      languagesLabel: "Idiomas",
      languagesValue: "Portugués, Inglés",
    },
    skills: {
      title: "Habilidades",
    },
    skill: {
      python: "Python",
      javascript: "JavaScript",
      communication: "Comunicación",
      teamwork: "Trabajo en equipo",
      css: "CSS",
      html: "HTML",
      sql: "SQL",
      awsAi: "AWS AI Practitioner",
    },
    experience: {
      title: "Experiencia profesional",
      description:
        "Destaca proyectos y logros que muestran tu evolución en la carrera.",
      item1: {
        date: "Oct 2025 — Actual",
        title: "Alest Consultoria • Pasantía en Desarrollo Back End",
      },
      item2: {
        date: "Ago 2025 — Oct 2025",
        title: "P4 Negócios Imobiliários • Analista de crédito junior",
        point1:
          "Responsable del análisis de documentación y datos financieros para la concesión de crédito.",
        point2:
          "Elaboración de planillas en Excel con fórmulas y tablas dinámicas para organizar información.",
        point3:
          "Apoyo en automatizaciones sencillas con Python y SQL para consultas e informes.",
      },
      item3: {
        date: "Abr 2025 — Ago 2025",
        title: "P4 Negócios Imobiliários • Asistente de crédito",
        point1:
          "Atención presencial en São Paulo, apoyo al equipo comercial y organización de procesos de crédito y documentación para análisis crediticio.",
      },
      item4: {
        date: "Abr 2023 — May 2024",
        title: "Solví Essencis Ambiental • Auxiliar administrativo",
        point1:
          "Creación de informes gerenciales y organización de bases de datos internas.",
        point2:
          "Soporte administrativo con Paquete Office y controles en Excel.",
        point3:
          "Organización de procesos y flujo de información del equipo.",
      },
      item5: {
        date: "Sep 2021 — Mar 2023",
        title: "Solví Essencis Ambiental • Aprendiz",
        point1:
          "Digitalización de documentos y apoyo en los procesos administrativos en general.",
      },
    },
    contact: {
      title: "¿Creamos algo juntos?",
      description:
        "¡Completa el formulario a continuación y me pondré en contacto lo antes posible!",
      emailLabel: "Tu correo electrónico",
      emailPlaceholder: "tu.correo@ejemplo.com",
      subjectLabel: "Asunto",
      subjectPlaceholder: "Ingresa el asunto",
      messageLabel: "Mensaje",
      messagePlaceholder: "Ingresa tu mensaje",
      submitBtn: "Enviar mensaje",
    },
    footer: {
      copy: "Mateus Camargo Faria. Todos los derechos reservados.",
    },
  },
};

const getNestedValue = (object, path) =>
  path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), object);

const applyTranslations = (language) => {
  const dictionary = translations[language] ?? translations.pt;

  textNodes.forEach((node) => {
    const value = getNestedValue(dictionary, node.dataset.i18n);
    if (typeof value === "string") {
      node.textContent = value;
    }
  });

  attrNodes.forEach((node) => {
    const attrName = node.dataset.i18nAttr;
    const key = node.dataset.i18nAttrKey;
    const value = getNestedValue(dictionary, key);
    if (attrName && typeof value === "string") {
      node.setAttribute(attrName, value);
    }
  });
};

const setActiveLanguage = (language) => {
  languageButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });
};

yearBadge.textContent = new Date().getFullYear();
applyTranslations("pt");
setActiveLanguage("pt");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLanguage = button.dataset.lang;
    applyTranslations(selectedLanguage);
    setActiveLanguage(selectedLanguage);
  });
});
