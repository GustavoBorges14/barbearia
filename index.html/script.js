const WHATSAPP_NUMBER = "5511999999999"; // Troque pelo número com DDI + DDD

const SERVICOS = [
  {
    id: "corte-masculino",
    nome: "Corte masculino",
    preco: "R$ 40,00",
    duracao: "35 min",
    avaliacao: "★★★★★ 4.9",
    detalhes: "1 atendimento avulso.",
    isAssinatura: false,
    horarios: [
      "08:00", "08:45", "09:30", "10:15", "11:00", "11:45",
      "13:00", "13:45", "14:30", "15:15", "16:00", "16:45",
      "17:30", "18:15", "19:00", "19:45", "20:30"
    ]
  },
  {
    id: "corte-feminino",
    nome: "Corte feminino",
    preco: "R$ 40,00",
    duracao: "45 min",
    avaliacao: "★★★★★ 4.8",
    detalhes: "1 atendimento avulso.",
    isAssinatura: false,
    horarios: [
      "08:00", "09:00", "10:00", "11:00",
      "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
    ]
  },
  {
    id: "corte-infantil",
    nome: "Corte infantil",
    preco: "R$ 35,00",
    duracao: "30 min",
    avaliacao: "★★★★★ 4.9",
    detalhes: "1 atendimento avulso.",
    isAssinatura: false,
    horarios: [
      "08:00", "08:40", "09:20", "10:00", "10:40", "11:20",
      "13:00", "13:40", "14:20", "15:00", "15:40", "16:20",
      "17:00", "17:40", "18:20", "19:00", "19:40", "20:20"
    ]
  },
  {
    id: "barba",
    nome: "Barba",
    preco: "R$ 15,00",
    duracao: "25 min",
    avaliacao: "★★★★★ 4.8",
    detalhes: "1 atendimento avulso.",
    isAssinatura: false,
    horarios: [
      "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
      "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
      "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"
    ]
  },
  {
    id: "sobrancelha",
    nome: "Sobrancelha",
    preco: "R$ 10,00",
    duracao: "20 min",
    avaliacao: "★★★★☆ 4.7",
    detalhes: "1 atendimento avulso.",
    isAssinatura: false,
    horarios: [
      "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
      "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
      "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"
    ]
  },
  {
    id: "progressiva",
    nome: "Progressiva",
    preco: "R$ 140,00",
    duracao: "2h",
    avaliacao: "★★★★★ 4.9",
    detalhes: "1 sessão de tratamento.",
    isAssinatura: false,
    horarios: ["08:00", "10:30", "13:30", "16:00", "18:30"]
  },
  {
    id: "corte-progressiva",
    nome: "Corte + progressiva",
    preco: "R$ 180,00",
    duracao: "2h30",
    avaliacao: "★★★★★ 4.8",
    detalhes: "Corte + tratamento na mesma sessão.",
    isAssinatura: false,
    horarios: ["08:00", "11:00", "14:30", "17:30"]
  },
  {
    id: "corte-sobrancelha-barba",
    nome: "Corte + sobrancelha e barba",
    preco: "R$ 65,00",
    duracao: "1h15",
    avaliacao: "★★★★★ 5.0",
    detalhes: "Combo completo de finalização masculina.",
    isAssinatura: false,
    horarios: ["08:00", "09:30", "11:00", "13:00", "14:30", "16:00", "17:30", "19:00"]
  },
  {
    id: "pacote-completo",
    nome: "Pacote completo (tudo)",
    preco: "R$ 205,00",
    duracao: "3h",
    avaliacao: "★★★★★ 4.9",
    detalhes: "Inclui corte, barba, sobrancelha e progressiva em 1 sessão.",
    isAssinatura: false,
    horarios: ["08:00", "11:30", "15:00", "17:30"]
  },
  {
    id: "pacote-mensal",
    nome: "Pacote mensal (Assinatura)",
    preco: "R$ 140,00/mês",
    duracao: "4 cortes/mês",
    avaliacao: "★★★★★ 4.9",
    detalhes: "Assinatura mensal recorrente: até 4 cortes no mês (sem acumular para o próximo).",
    isAssinatura: true,
    horarios: [
      "08:00", "09:00", "10:00", "11:00",
      "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "20:30"
    ]
  }
];

let servicoSelecionado = null;
let horarioSelecionado = null;

const modal = document.getElementById("modal-agendamento");
const modalFechar = document.getElementById("modal-fechar");
const selectServicoModal = document.getElementById("select-servico-modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalPreco = document.getElementById("modal-preco");
const modalDetalhes = document.getElementById("modal-detalhes");
const campoAssinatura = document.getElementById("campo-assinatura");
const selectDiaCobranca = document.getElementById("dia-cobranca");
const listaHorarios = document.getElementById("lista-horarios");
const inputNome = document.getElementById("cliente-nome");
const inputData = document.getElementById("cliente-data");
const btnConfirmar = document.getElementById("btn-confirmar-whats");
const previewMsg = document.getElementById("preview-mensagem");

function preencherSelectModal() {
  if (!selectServicoModal) return;
  selectServicoModal.innerHTML = '<option value="">-- Selecione um serviço ou assinatura --</option>';

  SERVICOS.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.isAssinatura ? `Assinatura: ${s.nome} (${s.preco})` : `${s.nome} (${s.preco})`;
    selectServicoModal.appendChild(opt);
  });
}

function configurarDataMinima() {
  if (!inputData) return;
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");
  const dataFormatada = `${ano}-${mes}-${dia}`;
  inputData.min = dataFormatada;
  inputData.value = dataFormatada;
}

function formatarDataBR(dataISO) {
  if (!dataISO) return "a combinar";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

function montarMensagem() {
  if (!servicoSelecionado) {
    return "Selecione um serviço ou assinatura acima para gerar a mensagem.";
  }

  const nomeCliente = inputNome?.value.trim() || "Cliente";
  const dataBR = formatarDataBR(inputData?.value);
  const horaTexto = horarioSelecionado || "a escolher";

  if (servicoSelecionado.isAssinatura) {
    const diaCobranca = selectDiaCobranca?.value || "Todo dia 10";
    return [
      "Olá! Gostaria de ativar a assinatura mensal da Barbearia:",
      `• Cliente: ${nomeCliente}`,
      "• Modalidade: Assinatura recorrente (renovação mensal)",
      `• Plano: ${servicoSelecionado.nome}`,
      `• Valor: ${servicoSelecionado.preco}`,
      `• Dia de cobrança: ${diaCobranca}`,
      `• 1º atendimento: ${dataBR} às ${horaTexto}`,
      "• Local: Rua Cruzeiro do Sul, S/N (Estação Manoel Feio)"
    ].join("\n");
  }

  return [
    "Olá! Gostaria de agendar na Barbearia:",
    `• Cliente: ${nomeCliente}`,
    "• Modalidade: Atendimento avulso",
    `• Serviço: ${servicoSelecionado.nome}`,
    `• Valor: ${servicoSelecionado.preco}`,
    `• Detalhes: ${servicoSelecionado.detalhes}`,
    `• Data: ${dataBR}`,
    `• Horário: ${horaTexto}`,
    "• Local: Rua Cruzeiro do Sul, S/N (Estação Manoel Feio)"
  ].join("\n");
}

function atualizarPreview() {
  if (!previewMsg) return;
  previewMsg.textContent = montarMensagem();
}

function renderizarHorarios(horarios) {
  if (!listaHorarios) return;
  listaHorarios.innerHTML = "";

  if (!horarios || horarios.length === 0) {
    horarioSelecionado = null;
    listaHorarios.innerHTML = "<p class=\"modal-detalhes\">Escolha uma opção acima para ver os horários.</p>";
    return;
  }

  horarioSelecionado = horarios[0];
  horarios.forEach((hora) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hora-btn" + (hora === horarioSelecionado ? " ativo" : "");
    btn.textContent = hora;

    btn.addEventListener("click", () => {
      horarioSelecionado = hora;
      document.querySelectorAll(".hora-btn").forEach((el) => el.classList.remove("ativo"));
      btn.classList.add("ativo");
      atualizarPreview();
    });

    listaHorarios.appendChild(btn);
  });
}

function selecionarServico(servicoId) {
  const encontrado = SERVICOS.find((item) => item.id === servicoId);

  if (!encontrado) {
    servicoSelecionado = null;
    if (selectServicoModal) selectServicoModal.value = "";
    if (modalTitulo) modalTitulo.textContent = "Escolha um serviço ou assinatura";
    if (modalPreco) modalPreco.textContent = "";
    if (modalDetalhes) modalDetalhes.textContent = "Use o seletor acima para escolher entre avulso ou assinatura.";
    if (campoAssinatura) campoAssinatura.style.display = "none";
    if (btnConfirmar) btnConfirmar.textContent = "Abrir WhatsApp com mensagem pronta";
    renderizarHorarios([]);
    atualizarPreview();
    return;
  }

  servicoSelecionado = encontrado;
  if (selectServicoModal) selectServicoModal.value = encontrado.id;

  modalTitulo.textContent = `${encontrado.nome} (${encontrado.duracao})`;
  modalPreco.textContent = encontrado.isAssinatura
    ? `Assinatura: ${encontrado.preco}`
    : `Valor: ${encontrado.preco}`;
  if (modalDetalhes) modalDetalhes.textContent = encontrado.detalhes;

  if (campoAssinatura) {
    campoAssinatura.style.display = encontrado.isAssinatura ? "flex" : "none";
  }

  if (btnConfirmar) {
    btnConfirmar.textContent = encontrado.isAssinatura
      ? "Assinar no WhatsApp"
      : "Abrir WhatsApp com mensagem pronta";
  }

  renderizarHorarios(encontrado.horarios);
  atualizarPreview();
}

function abrirAgendamento(servicoId) {
  if (!modal) return;
  preencherSelectModal();

  if (servicoId && servicoId !== "geral") {
    selecionarServico(servicoId);
  } else {
    selecionarServico(null);
  }

  modal.classList.add("aberto");
  modal.setAttribute("aria-hidden", "false");
  selectServicoModal?.focus();
}

function fecharAgendamento() {
  if (!modal) return;
  modal.classList.remove("aberto");
  modal.setAttribute("aria-hidden", "true");
}

function inicializarCards() {
  const cards = document.querySelectorAll(".card[data-servico]");

  cards.forEach((card) => {
    const id = card.getAttribute("data-servico");
    const servico = SERVICOS.find((s) => s.id === id);

    card.querySelector(".card-rating")?.remove();
    card.querySelector(".card-preco")?.remove();
    card.querySelector(".card-acao")?.remove();

    if (servico) {
      const ratingEl = document.createElement("div");
      ratingEl.className = "card-rating";
      ratingEl.textContent = servico.avaliacao;
      card.appendChild(ratingEl);

      const precoEl = document.createElement("strong");
      precoEl.className = "card-preco";
      precoEl.textContent = servico.preco;
      card.appendChild(precoEl);

      const dicaEl = document.createElement("span");
      dicaEl.className = "card-acao";
      dicaEl.textContent = servico.isAssinatura
        ? "Ver plano de assinatura →"
        : "Ver preço e escolher horário →";
      card.appendChild(dicaEl);
    }

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.addEventListener("click", () => abrirAgendamento(id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        abrirAgendamento(id);
      }
    });
  });
}

function enviarWhatsApp() {
  if (!servicoSelecionado) {
    alert("Escolha um serviço ou assinatura antes de continuar.");
    return;
  }
  if (!horarioSelecionado) {
    alert("Escolha um horário antes de continuar.");
    return;
  }

  const texto = encodeURIComponent(montarMensagem());
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function inicializarLoja() {
  document.querySelectorAll(".btn-encomendar[data-produto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nomeProduto = btn.getAttribute("data-produto") || "Produto";
      const preco = btn.getAttribute("data-preco") || "A consultar";
      const mensagem = [
        "Olá! Gostaria de encomendar na lojinha da Barbearia:",
        `• Produto: ${nomeProduto}`,
        `• Valor: ${preco}`,
        "• Local: Rua Cruzeiro do Sul, S/N (Estação Manoel Feio)"
      ].join("\n");

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

function inicializarVoltarServicos() {
  document.querySelectorAll('.topbar-acoes a[href="index.html"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.location.href = "index.html";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  configurarDataMinima();
  inicializarCards();
  inicializarLoja();
  inicializarVoltarServicos();

  selectServicoModal?.addEventListener("change", (event) => {
    selecionarServico(event.target.value);
  });

  selectDiaCobranca?.addEventListener("change", atualizarPreview);

  modalFechar?.addEventListener("click", fecharAgendamento);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) fecharAgendamento();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("aberto")) {
      fecharAgendamento();
    }
  });

  inputNome?.addEventListener("input", atualizarPreview);
  inputData?.addEventListener("change", atualizarPreview);
  btnConfirmar?.addEventListener("click", enviarWhatsApp);

  document.querySelectorAll("[data-abrir-modal]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      abrirAgendamento(btn.getAttribute("data-abrir-modal") || "geral");
    });
  });
});