/* ==========================================================================
   Butterfly Creative Marketing 2027 — Scripts Modulares
   Zero dependências externas · WCAG 2.2 AA · Segurança & Performance
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WHATSAPP_NUMBER = "5564992081180";
  let siteConfig = {
    clientPortal: { confirmed: false, externalUrl: "" },
    crmIntegration: { enabled: false, endpoint: "/.netlify/functions/lead-capture" },
    founder: { photoAvailable: false, photoPath: "/assets/equipe/eliene-moreira.webp" }
  };

  /* 1. Ano dinâmico */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 2. Progresso de leitura, header sticky e ocultação inteligente do WhatsApp */
  const progressBar = document.getElementById("scroll-progress");
  const formSection = document.getElementById("formulario-contato") || document.getElementById("contact-form");
  const footerSection = document.getElementById("site-footer");

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    if (progressBar) {
      progressBar.style.transform = "scaleX(" + Math.min(Math.max(scrollTop / maxScroll, 0), 1).toFixed(4) + ")";
    }

    document.body.classList.toggle("is-scrolled", scrollTop > 20);
    document.body.classList.toggle("show-wa", scrollTop > 240);

    let hideWa = false;
    if (formSection) {
      const fRect = formSection.getBoundingClientRect();
      if (fRect.top < window.innerHeight * 1.05 && fRect.bottom > 0) {
        hideWa = true;
      }
    }
    if (!hideWa && footerSection) {
      const ftRect = footerSection.getBoundingClientRect();
      if (ftRect.top < window.innerHeight) {
        hideWa = true;
      }
    }
    const consentBar = document.getElementById("consent-bar");
    if (consentBar && !consentBar.hidden) {
      hideWa = true;
    }
    document.body.classList.toggle("hide-wa", hideWa);
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  /* 3. Mega-Dropdown acessível (Soluções no desktop) */
  const dropdownTrigger = document.getElementById("solucoes-trigger");
  const dropdownMenu = document.getElementById("solucoes-menu");

  function setDropdown(open) {
    if (!dropdownTrigger || !dropdownMenu) return;
    dropdownTrigger.setAttribute("aria-expanded", open ? "true" : "false");
    dropdownMenu.hidden = !open;
  }

  if (dropdownTrigger && dropdownMenu) {
    dropdownTrigger.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = dropdownTrigger.getAttribute("aria-expanded") === "true";
      setDropdown(!isOpen);
    });

    document.addEventListener("click", function (event) {
      if (!dropdownMenu.hidden && !dropdownMenu.contains(event.target) && event.target !== dropdownTrigger) {
        setDropdown(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !dropdownMenu.hidden) {
        setDropdown(false);
        dropdownTrigger.focus();
      }
    });
  }

  /* 4. Menu Mobile Drawer acessível */
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawerState(open) {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");

    if (open) {
      drawerBackdrop.hidden = false;
      requestAnimationFrame(function () {
        drawerBackdrop.classList.add("is-open");
      });
      document.body.style.overflow = "hidden";
      if (menuClose) menuClose.focus();
    } else {
      drawerBackdrop.classList.remove("is-open");
      document.body.style.overflow = "";
      window.setTimeout(function () {
        if (!mobileDrawer.classList.contains("is-open")) {
          drawerBackdrop.hidden = true;
        }
      }, 240);
    }
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      setDrawerState(!mobileDrawer.classList.contains("is-open"));
    });
    if (menuClose) {
      menuClose.addEventListener("click", function () {
        setDrawerState(false);
        menuToggle.focus();
      });
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", function () {
        setDrawerState(false);
        menuToggle.focus();
      });
    }
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerState(false);
        menuToggle.focus();
      }
    });
  }

  /* 5. Revelação sutil de seções */
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (!reducedMotion && "IntersectionObserver" in window && revealTargets.length > 0) {
    document.documentElement.classList.add("js-ready");
    const revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    revealTargets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        revealObs.observe(el);
      }
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 6. Vídeos com reprodução automática inteligente (Hero e Vitrine CRM ao entrar na tela) */
  function startAutoVideo(vid) {
    if (!vid) return;
    const lazySrc = vid.getAttribute("data-src");
    if (lazySrc && !vid.getAttribute("src")) {
      vid.src = lazySrc;
    }
    if (!vid.dataset.autoInit) {
      vid.muted = true;
      vid.setAttribute("muted", "");
      vid.playsInline = true;
      vid.setAttribute("playsinline", "");
      vid.dataset.autoInit = "1";
    }
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(function () {});
    }
  }

  const autoViewVideos = document.querySelectorAll("video[data-hero-autoplay], video[data-autoplay-on-view]");
  if (autoViewVideos.length > 0) {
    if (reducedMotion) {
      autoViewVideos.forEach(function (v) {
        v.removeAttribute("autoplay");
        v.pause();
      });
    } else if ("IntersectionObserver" in window) {
      const autoObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            const vid = entry.target;
            if (entry.isIntersecting) {
              startAutoVideo(vid);
            } else if (!vid.paused) {
              vid.pause();
            }
          });
        },
        { rootMargin: "180px 0px", threshold: 0.2 }
      );
      autoViewVideos.forEach(function (v) {
        autoObs.observe(v);
      });
    } else {
      autoViewVideos.forEach(startAutoVideo);
    }
  }

  /* 7. Vídeos não essenciais sob demanda por interação (Performance / CWV) */
  function pauseAllVideos(exceptVid) {
    document.querySelectorAll("video").forEach(function (vid) {
      if (vid !== exceptVid && !vid.paused && !vid.hasAttribute("data-hero-autoplay")) {
        vid.pause();
      }
    });
  }

  document.querySelectorAll("[data-lazy-video]").forEach(function (box) {
    const btn = box.querySelector(".video-play-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      const src = box.getAttribute("data-lazy-video");
      const img = box.querySelector("img");
      if (!src) return;

      const video = document.createElement("video");
      video.src = src;
      if (img && img.getAttribute("src")) {
        video.poster = img.getAttribute("src");
      }
      video.controls = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.preload = "metadata";
      video.autoplay = true;

      pauseAllVideos(video);
      box.replaceChildren(video);
      video.play().catch(function () {});
    });
  });

  const videoTabs = document.querySelectorAll("[data-video-tab]");
  const videoPanels = document.querySelectorAll("[data-video-panel]");
  videoTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const key = tab.getAttribute("data-video-tab");
      videoTabs.forEach(function (b) {
        b.setAttribute("aria-selected", b === tab ? "true" : "false");
      });
      videoPanels.forEach(function (panel) {
        const match = panel.getAttribute("data-video-panel") === key;
        panel.hidden = !match;
        if (!match) {
          const vid = panel.querySelector("video");
          if (vid && !vid.paused) vid.pause();
        }
      });
    });
  });

  /* 8. Demonstração Interativa de IA — 6 Cenários (Seção 8) */
  const aiScenarios = {
    clinicas: {
      messages: [
        { from: "client", sender: "Paciente", text: "Olá! Queria saber se há horário para avaliação clínica esta semana." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Olá! Temos disponibilidade sim. Para organizar seu agendamento, você prefere período da manhã ou da tarde?" },
        { from: "client", sender: "Paciente", text: "Quinta-feira à tarde seria ideal." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Perfeito! Registrei sua preferência para quinta à tarde e encaminhei à recepção para confirmar o horário exato com você." }
      ],
      flow: ["1. Primeiro atendimento", "2. Triagem de agendamento", "3. Encaminhamento humano"]
    },
    liberais: {
      messages: [
        { from: "client", sender: "Interessado", text: "Boa noite! Você faz atendimento online para consultoria individual?" },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Boa noite! Sim, realizamos atendimento online com horário agendado. Qual é a principal demanda que você gostaria de tratar?" },
        { from: "client", sender: "Interessado", text: "Preciso revisar um contrato empresarial ainda esta semana." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Ótimo! Anotei sua urgência e seu resumo na agenda para o profissional retornar logo no início do expediente." }
      ],
      flow: ["1. Resposta fora do horário", "2. Qualificação da demanda", "3. Retorno priorizado"]
    },
    prestadores: {
      messages: [
        { from: "client", sender: "Cliente", text: "Oi! Vocês fazem orçamento para instalação comercial?" },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Olá! Fazemos sim. Para agilizar o orçamento, qual a cidade do imóvel e o tipo de ambiente?" },
        { from: "client", sender: "Cliente", text: "Em Goiânia, sala comercial de 90 m²." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Perfeito! Já organizei os dados da sua solicitação no funil de orçamentos e nossa equipe técnica continuará o atendimento com você." }
      ],
      flow: ["1. Solicitação de orçamento", "2. Coleta de dados técnicos", "3. Registro no funil"]
    },
    pmes: {
      messages: [
        { from: "client", sender: "Lead", text: "Vi o anúncio de vocês e quero entender como funciona para empresas." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Olá! Obrigado pelo contato. Quantas pessoas atuam no atendimento hoje e qual o maior gargalo da operação?" },
        { from: "client", sender: "Lead", text: "Somos 6 pessoas e perdemos controle dos retornos no WhatsApp." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Entendido! Registrei seu perfil e a origem da campanha no CRM para um consultor apresentar uma demonstração sob medida." }
      ],
      flow: ["1. Qualificação de lead", "2. Organização de processos", "3. Agendamento consultivo"]
    },
    escritorios: {
      messages: [
        { from: "client", sender: "Cliente", text: "Bom dia! Preciso enviar os documentos mensais e confirmar o protocolo." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Bom dia! Você pode informar o nome da empresa e o departamento desejado (financeiro, fiscal ou administrativo)?" },
        { from: "client", sender: "Cliente", text: "Empresa Alfa, departamento financeiro." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Obrigado! Direcionei sua solicitação diretamente à fila do setor financeiro com histórico organizado para agilizar a conferência." }
      ],
      flow: ["1. Triagem departamental", "2. Organização documental", "3. Direcionamento interno"]
    },
    comercial: {
      messages: [
        { from: "client", sender: "Prospect", text: "Recebi a proposta de vocês ontem e fiquei com uma dúvida sobre a implantação." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Olá! Que bom falar com você. A implantação é definida conforme o escopo da proposta. Posso acionar o consultor responsável pela sua conta agora?" },
        { from: "client", sender: "Prospect", text: "Sim, pode pedir para me chamar ainda hoje." },
        { from: "ai", sender: "Assistente Virtual (Simulação)", text: "Feito! Atualizei seu card no Kanban comercial e notifiquei o consultor responsável com todo o histórico da conversa." }
      ],
      flow: ["1. Acompanhamento comercial", "2. Atualização do Kanban", "3. Transbordo ao vendedor"]
    }
  };

  const simTabs = document.querySelectorAll("[data-scenario]");
  const chatStage = document.getElementById("ai-chat-stage");
  const simFlow = document.getElementById("ai-sim-flow");

  function renderScenario(key) {
    const data = aiScenarios[key];
    if (!data || !chatStage || !simFlow) return;

    const frag = document.createDocumentFragment();
    data.messages.forEach(function (msg, idx) {
      const bubble = document.createElement("div");
      bubble.className = "chat-msg " + (msg.from === "ai" ? "from-ai" : "from-client");
      bubble.style.animationDelay = idx * 70 + "ms";

      const sender = document.createElement("span");
      sender.className = "chat-sender";
      sender.textContent = msg.sender;

      bubble.appendChild(sender);
      bubble.appendChild(document.createTextNode(msg.text));
      frag.appendChild(bubble);
    });
    chatStage.replaceChildren(frag);

    const flowFrag = document.createDocumentFragment();
    data.flow.forEach(function (step) {
      const span = document.createElement("span");
      span.textContent = step;
      flowFrag.appendChild(span);
    });
    simFlow.replaceChildren(flowFrag);
  }

  simTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const key = tab.getAttribute("data-scenario");
      simTabs.forEach(function (b) {
        b.setAttribute("aria-selected", b === tab ? "true" : "false");
      });
      renderScenario(key);
    });
  });

  /* 9. Filtros: Módulos do CRM AI, Portfólio e Categorias de Conteúdo */
  document.querySelectorAll("[data-crm-group]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-crm-group");
      document.querySelectorAll("[data-crm-group]").forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      document.querySelectorAll("[data-module-group]").forEach(function (card) {
        card.hidden = target !== "all" && card.getAttribute("data-module-group") !== target;
      });
    });
  });

  document.querySelectorAll("[data-portfolio-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-portfolio-filter");
      document.querySelectorAll("[data-portfolio-filter]").forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      document.querySelectorAll("[data-portfolio-item]").forEach(function (item) {
        const cats = (item.getAttribute("data-portfolio-item") || "").split(/\s+/);
        item.hidden = filter !== "all" && cats.indexOf(filter) === -1;
      });
    });
  });

  document.querySelectorAll("[data-content-cat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const cat = btn.getAttribute("data-content-cat");
      document.querySelectorAll("[data-content-cat]").forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      document.querySelectorAll("[data-trail-cat]").forEach(function (card) {
        card.hidden = cat !== "all" && card.getAttribute("data-trail-cat") !== cat;
      });
    });
  });

  /* 10. Carrossel Estratégico (offsetLeft exato + dots + teclado) */
  const carouselTrack = document.getElementById("carousel-track");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  const carouselCounter = document.getElementById("carousel-counter");
  const carouselDotsWrap = document.getElementById("carousel-dots");

  if (carouselTrack) {
    const slides = carouselTrack.querySelectorAll(".carousel-slide");
    const totalSlides = slides.length;
    let activeSlideIndex = 0;

    if (carouselDotsWrap && totalSlides > 0) {
      const dotsFrag = document.createDocumentFragment();
      for (let i = 0; i < totalSlides; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Ir para o slide " + (i + 1));
        dot.addEventListener("click", function () {
          scrollToSlide(i);
        });
        dotsFrag.appendChild(dot);
      }
      carouselDotsWrap.replaceChildren(dotsFrag);
    }

    function updateIndicators(idx) {
      const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
      activeSlideIndex = clamped;
      if (carouselCounter) carouselCounter.textContent = clamped + 1 + " / " + totalSlides;
      if (carouselDotsWrap) {
        carouselDotsWrap.querySelectorAll(".carousel-dot").forEach(function (d, i) {
          d.classList.toggle("is-active", i === clamped);
        });
      }
    }

    function scrollToSlide(index) {
      const targetIndex = (index + totalSlides) % totalSlides;
      const targetSlide = slides[targetIndex];
      const left = targetSlide ? targetSlide.offsetLeft : targetIndex * carouselTrack.clientWidth;
      carouselTrack.scrollTo({ left: left, behavior: reducedMotion ? "auto" : "smooth" });
      updateIndicators(targetIndex);
    }

    if (carouselPrev) carouselPrev.addEventListener("click", function () { scrollToSlide(activeSlideIndex - 1); });
    if (carouselNext) carouselNext.addEventListener("click", function () { scrollToSlide(activeSlideIndex + 1); });

    carouselTrack.addEventListener("scroll", function () {
      const w = carouselTrack.clientWidth || 1;
      const cur = Math.round(carouselTrack.scrollLeft / w);
      if (cur !== activeSlideIndex) updateIndicators(cur);
    }, { passive: true });

    carouselTrack.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollToSlide(activeSlideIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollToSlide(activeSlideIndex - 1);
      }
    });
  }

  /* 11. Carregamento de configurações reais (/data/site-config.json, /data/crm-config.json, /data/conteudos.json) */
  if (window.location.protocol !== "file:") {
    fetch("/data/site-config.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg) return;
        siteConfig = cfg;

        if (cfg.clientPortal && cfg.clientPortal.confirmed && cfg.clientPortal.externalUrl) {
          document.querySelectorAll("[data-portal-link]").forEach(function (el) {
            el.href = cfg.clientPortal.externalUrl;
            el.target = "_blank";
            el.rel = "noopener noreferrer";
          });
          const directBtn = document.getElementById("portal-direct-btn");
          if (directBtn) {
            directBtn.href = cfg.clientPortal.externalUrl;
            directBtn.textContent = "Acessar plataforma oficial →";
          }
        }

        if (cfg.founder && cfg.founder.photoAvailable && cfg.founder.photoPath) {
          document.querySelectorAll("[data-founder-photo]").forEach(function (frame) {
            if (frame.querySelector("img")) return;
            const img = document.createElement("img");
            img.src = cfg.founder.photoPath;
            img.alt = "Fotografia profissional de " + (cfg.founder.name || "Eliene Moreira da Silva");
            frame.replaceChildren(img);
          });
        }
      })
      .catch(function () {});

    const crmSlots = document.querySelectorAll("[data-crm-media-slot]");
    if (crmSlots.length > 0) {
      fetch("/data/crm-config.json")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (crm) {
          if (!crm || !crm.mediaAssets) return;
          crmSlots.forEach(function (slot) {
            const key = slot.getAttribute("data-crm-media-slot");
            const asset = crm.mediaAssets[key];
            if (!asset || !asset.available || !asset.file) return;

            if (key === "demoVideo") {
              const vid = document.createElement("video");
              vid.src = asset.file;
              if (asset.poster) vid.poster = asset.poster;
              vid.controls = true;
              vid.playsInline = true;
              vid.preload = "none";
              vid.style.width = "100%";
              vid.style.borderRadius = "12px";
              slot.replaceChildren(vid);
            } else {
              const img = document.createElement("img");
              img.src = asset.file;
              img.alt = asset.label || "Tela real do Butterfly CRM AI";
              img.loading = "lazy";
              img.style.width = "100%";
              img.style.borderRadius = "12px";
              slot.style.padding = "8px";
              slot.replaceChildren(img);
            }
          });
        })
        .catch(function () {});
    }

    const publishedWrap = document.getElementById("published-articles-wrap");
    const publishedGrid = document.getElementById("published-articles-grid");
    if (publishedWrap && publishedGrid) {
      fetch("/data/conteudos.json")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (!data || !Array.isArray(data.artigos) || data.artigos.length === 0) return;
          const frag = document.createDocumentFragment();
          data.artigos.forEach(function (post) {
            const card = document.createElement("article");
            card.className = "card";
            card.setAttribute("data-trail-cat", post.categoriaSlug || "novidades-da-butterfly");

            const tag = document.createElement("span");
            tag.className = "badge badge-purple";
            tag.style.alignSelf = "flex-start";
            tag.textContent = (post.categoria || "Artigo") + (post.tempoLeitura ? " · " + post.tempoLeitura : "");

            const h3 = document.createElement("h3");
            h3.textContent = post.titulo || "";

            const desc = document.createElement("p");
            desc.textContent = post.descricao || "";

            card.appendChild(tag);
            card.appendChild(h3);
            card.appendChild(desc);

            if (post.url) {
              const a = document.createElement("a");
              a.className = "card-link";
              a.href = post.url;
              a.textContent = "Ler artigo →";
              card.appendChild(a);
            }
            frag.appendChild(card);
          });
          publishedGrid.replaceChildren(frag);
          publishedWrap.hidden = false;
        })
        .catch(function () {});
    }
  }

  /* 12. Formulário de Contato / Demonstração (CRM AI + Contingência Netlify Forms) */
  const contactForm = document.getElementById("contact-form");
  const phoneInput = document.getElementById("whatsapp");
  const formFeedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("form-submit-btn");

  function formatBrazilPhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      phoneInput.value = formatBrazilPhone(phoneInput.value);
    });
  }

  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const solParam = params.get("solucao");
    const servicoSelect = document.getElementById("servico");
    if (solParam && servicoSelect) {
      Array.from(servicoSelect.options).forEach(function (opt) {
        if (opt.value.toLowerCase() === solParam.toLowerCase()) {
          servicoSelect.value = opt.value;
        }
      });
    }

    const origemField = document.getElementById("origem_lead");
    const campanhaField = document.getElementById("campanha_origem");
    const paginaField = document.getElementById("pagina_origem");
    if (origemField) origemField.value = params.get("utm_source") || (document.referrer ? "referencia" : "direto");
    if (campanhaField) campanhaField.value = params.get("utm_campaign") || params.get("motivo") || "";
    if (paginaField) paginaField.value = window.location.pathname;
  }

  function setFieldError(fieldId, errorId, message) {
    const wrap = document.getElementById(fieldId);
    const err = document.getElementById(errorId);
    if (wrap) wrap.classList.toggle("has-error", Boolean(message));
    if (err) err.textContent = message || "";
  }

  function buildWhatsAppSummaryUrl(formData) {
    const parts = [
      "Olá! Vim pelo site da Butterfly Creative Marketing.",
      formData.get("nome") ? "Nome: " + formData.get("nome") : "",
      formData.get("empresa") ? "Empresa: " + formData.get("empresa") : "",
      formData.get("segmento") ? "Segmento: " + formData.get("segmento") : "",
      formData.get("servico") ? "Interesse: " + formData.get("servico") : "",
      formData.get("mensagem") ? "Necessidade: " + formData.get("mensagem") : ""
    ].filter(Boolean);
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(parts.join(" | "));
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const dataHorario = document.getElementById("data_horario");
      if (dataHorario) dataHorario.value = new Date().toISOString();

      const nomeVal = (document.getElementById("nome").value || "").trim();
      const phoneDigits = (document.getElementById("whatsapp").value || "").replace(/\D/g, "");
      const emailVal = (document.getElementById("email").value || "").trim();

      let valid = true;
      if (nomeVal.length < 2) {
        setFieldError("field-nome", "err-nome", "Informe seu nome completo.");
        valid = false;
      } else {
        setFieldError("field-nome", "err-nome", "");
      }

      if (phoneDigits.length < 10) {
        setFieldError("field-whatsapp", "err-whatsapp", "Informe um telefone ou WhatsApp válido com DDD.");
        valid = false;
      } else {
        setFieldError("field-whatsapp", "err-whatsapp", "");
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError("field-email", "err-email", "Informe um e-mail válido ou deixe em branco.");
        valid = false;
      } else {
        setFieldError("field-email", "err-email", "");
      }

      if (!valid) {
        const firstErr = contactForm.querySelector(".has-error input");
        if (firstErr) firstErr.focus();
        return;
      }

      const formData = new FormData(contactForm);
      const waHandoffUrl = buildWhatsAppSummaryUrl(formData);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando com segurança...";
      }

      function submitToNetlifyForms() {
        return fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(formData).toString()
        }).then(function (res) {
          if (!res.ok) throw new Error("NETLIFY_FORM_ERROR");
          return { channel: "netlify" };
        });
      }

      let submissionPromise;
      if (siteConfig.crmIntegration && siteConfig.crmIntegration.enabled && siteConfig.crmIntegration.endpoint) {
        const payload = Object.fromEntries(formData.entries());
        submissionPromise = fetch(siteConfig.crmIntegration.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function (res) {
            if (!res.ok) throw new Error("CRM_UNAVAILABLE");
            return res.json();
          })
          .catch(function () {
            return submitToNetlifyForms();
          });
      } else {
        submissionPromise = submitToNetlifyForms();
      }

      submissionPromise
        .then(function () {
          formFeedback.hidden = false;
          formFeedback.className = "form-feedback is-success";
          formFeedback.replaceChildren();
          formFeedback.appendChild(
            document.createTextNode("Solicitação registrada com sucesso! Nossa equipe retornará seu contato. Se preferir falar agora mesmo: ")
          );
          const link = document.createElement("a");
          link.href = waHandoffUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.style.textDecoration = "underline";
          link.style.fontWeight = "700";
          link.textContent = "continuar no WhatsApp →";
          formFeedback.appendChild(link);
          contactForm.reset();
        })
        .catch(function () {
          formFeedback.hidden = false;
          formFeedback.className = "form-feedback is-error";
          formFeedback.replaceChildren();
          formFeedback.appendChild(
            document.createTextNode("Não foi possível confirmar o registro automático neste momento. Para não perder seu atendimento, envie diretamente pelo nosso ")
          );
          const link = document.createElement("a");
          link.href = waHandoffUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.style.textDecoration = "underline";
          link.style.fontWeight = "700";
          link.textContent = "WhatsApp oficial →";
          formFeedback.appendChild(link);
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Enviar solicitação";
          }
        });
    });
  }

  /* 13. Preferências de Privacidade (sem scripts não essenciais antes do consentimento) */
  const consentBar = document.getElementById("consent-bar");
  const CONSENT_KEY = "butterfly_privacy_pref_v1";
  if (consentBar) {
    let savedPref = null;
    try {
      savedPref = window.localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      savedPref = "essential";
    }

    if (!savedPref) {
      consentBar.hidden = false;
      updateScrollUI();
    }

    consentBar.querySelectorAll("[data-consent]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const choice = btn.getAttribute("data-consent") || "essential";
        try {
          window.localStorage.setItem(CONSENT_KEY, choice);
        } catch (e) {}
        consentBar.hidden = true;
        updateScrollUI();
      });
    });
  }
})();
