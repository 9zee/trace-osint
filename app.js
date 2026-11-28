
"use strict";

// TRACE.OSINT — DASHBOARD ENGINE
// BY LUT DEV

document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("casesGrid");
    const search = document.getElementById("caseSearch");
    const country = document.getElementById("countryFilter");
    const status = document.getElementById("statusFilter");
    const category = document.getElementById("categoryFilter");
    const empty = document.getElementById("emptyState");

    if (!grid || !window.CASOS) {
        console.error("[TRACE.OSINT] Base de casos não encontrada.");
        return;
    }

    const casos = window.CASOS;

    // ===================================
    // INDICADORES
    // ===================================

    function atualizarIndicadores() {

        document.getElementById("totalCases").textContent = casos.length;

        document.getElementById("totalCountries").textContent =
            new Set(casos.map(c => c.pais)).size;

        document.getElementById("openCases").textContent =
            casos.filter(c => c.status === "nao-solucionado").length;

        document.getElementById("closedCases").textContent =
            casos.filter(c => c.status === "condenado").length;
    }

    // ===================================
    // FILTRO DE PAÍSES
    // ===================================

    function carregarPaises() {

        const paises = [...new Set(casos.map(c => c.pais))].sort();

        paises.forEach(pais => {
            const option = document.createElement("option");
            option.value = pais;
            option.textContent = pais;
            country.appendChild(option);
        });

    }

    // ===================================
    // CRIAR CARD
    // ===================================

    function criarCard(caso) {

        const article = document.createElement("article");
        article.className = "case-card";

        const header = document.createElement("div");
        header.className = "case-card-header";

        const countryLabel = document.createElement("span");
        countryLabel.className = "case-country";
        countryLabel.textContent = `${caso.bandeira} ${caso.pais}`;

        const id = document.createElement("span");
        id.className = "case-id";
        id.textContent = caso.id;

        header.append(countryLabel, id);

        const title = document.createElement("h3");
        title.textContent = caso.nome;

        const metadata = document.createElement("div");
        metadata.className = "case-metadata";

        const year = document.createElement("span");
        year.textContent = `ANO: ${caso.ano}`;

        const type = document.createElement("span");
        type.textContent = caso.categoria.replaceAll("-", " ").toUpperCase();

        metadata.append(year, type);

        const description = document.createElement("p");
        description.className = "case-description";
        description.textContent = caso.descricao;

        const statusBadge = document.createElement("span");
        statusBadge.className = `case-status status-${caso.status}`;
        statusBadge.textContent = caso.statusTexto;

        const footer = document.createElement("div");
        footer.className = "case-card-footer";

        const source = document.createElement("span");
        source.textContent = caso.fonteNome;

        const link = document.createElement("a");
        link.href = caso.fonte;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "VER FONTE ↗";

        footer.append(source, link);

        article.append(
            header,
            title,
            metadata,
            description,
            statusBadge,
            footer
        );

        return article;
    }

    // ===================================
    // RENDERIZAR CASOS
    // ===================================

    function renderizarCasos(lista) {

        grid.replaceChildren();

        lista.forEach(caso => {
            grid.appendChild(criarCard(caso));
        });

        empty.hidden = lista.length !== 0;

        document.getElementById("resultsCount").textContent =
            `${lista.length} REGISTRO(S) ENCONTRADO(S)`;
    }

    // ===================================
    // APLICAR FILTROS
    // ===================================

    function filtrarCasos() {

        const termo = search.value
            .trim()
            .toLocaleLowerCase("pt-BR");

        const paisSelecionado = country.value;
        const statusSelecionado = status.value;
        const categoriaSelecionada = category.value;

        const filtrados = casos.filter(caso => {

            const texto = [
                caso.nome,
                caso.pais,
                caso.descricao,
                caso.id,
                caso.continente
            ].join(" ").toLocaleLowerCase("pt-BR");

            const correspondeTexto = !termo || texto.includes(termo);
            const correspondePais = !paisSelecionado || caso.pais === paisSelecionado;
            const correspondeStatus = !statusSelecionado || caso.status === statusSelecionado;
            const correspondeCategoria = !categoriaSelecionada || caso.categoria === categoriaSelecionada;

            return (
                correspondeTexto &&
                correspondePais &&
                correspondeStatus &&
                correspondeCategoria
            );
        });

        renderizarCasos(filtrados);
    }

    // ===================================
    // DISTRIBUIÇÃO POR PAÍS
    // ===================================

    function renderizarPaises() {

        const container = document.getElementById("countryOverview");
        container.replaceChildren();

        const contagem = {};

        casos.forEach(caso => {
            contagem[caso.pais] = (contagem[caso.pais] || 0) + 1;
        });

        Object.entries(contagem).forEach(([pais, quantidade]) => {

            const button = document.createElement("button");
            button.className = "country-item";

            const name = document.createElement("strong");
            name.textContent = pais;

            const total = document.createElement("span");
            total.textContent = `${quantidade} caso(s)`;

            button.append(name, total);

            button.addEventListener("click", () => {
                country.value = pais;
                filtrarCasos();

                document.getElementById("cases").scrollIntoView({
                    behavior: "smooth"
                });
            });

            container.appendChild(button);
        });
    }

    // ===================================
    // LINHA DO TEMPO
    // ===================================

    function renderizarTimeline() {

        const container = document.getElementById("timelineList");
        container.replaceChildren();

        const ordenados = [...casos].sort((a, b) =>
            b.atualizacao.localeCompare(a.atualizacao)
        );

        ordenados.forEach(caso => {

            const item = document.createElement("div");
            item.className = "timeline-item";

            const date = document.createElement("time");
            date.textContent = new Date(
                `${caso.atualizacao}T12:00:00`
            ).toLocaleDateString("pt-BR");

            const title = document.createElement("strong");
            title.textContent = caso.nome;

            const countryName = document.createElement("span");
            countryName.textContent = caso.pais;

            item.append(date, title, countryName);
            container.appendChild(item);
        });
    }

    // ===================================
    // EVENTOS
    // ===================================

    search.addEventListener("input", filtrarCasos);
    country.addEventListener("change", filtrarCasos);
    status.addEventListener("change", filtrarCasos);
    category.addEventListener("change", filtrarCasos);

    // ===================================
    // INICIAR
    // ===================================

    carregarPaises();
    atualizarIndicadores();
    renderizarPaises();
    renderizarTimeline();
    renderizarCasos(casos);

    console.log("[TRACE.OSINT] Dashboard carregado.");
    console.log("[TRACE.OSINT] BY LUT DEV");

});
