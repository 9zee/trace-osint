
"use strict";

// TRACE.OSINT — GLOBAL CASE DATABASE
// CREATED BY LUT DEV

const CASOS = [

    {
        id: "US-001",
        nome: "Golden State Killer",
        pais: "Estados Unidos",
        bandeira: "🇺🇸",
        continente: "América do Norte",
        ano: 1974,
        categoria: "crime-serial",
        status: "condenado",
        statusTexto: "CONDENADO",
        destaque: "ALTA RELEVÂNCIA",
        descricao: "Série de crimes cometidos na Califórnia durante as décadas de 1970 e 1980. Joseph James DeAngelo foi identificado em 2018 por investigação genética e condenado em 2020.",
        atualizacao: "2020-08-21",
        fonteNome: "Orange County District Attorney",
        fonte: "https://ocdistrictattorney.gov/press/joseph-james-deangelo-jr-sentenced-to-11-consecutive-life-terms-without-the-possibility-of-parole-for-13-murders-and-an-additional-consecutive-life-term-for-13-kidnappings/"
    },

    {
        id: "UK-001",
        nome: "Desaparecimento de Madeleine McCann",
        pais: "Reino Unido / Portugal",
        bandeira: "🇬🇧",
        continente: "Europa",
        ano: 2007,
        categoria: "desaparecimento",
        status: "investigacao",
        statusTexto: "INVESTIGAÇÃO ATIVA",
        destaque: "CASO INTERNACIONAL",
        descricao: "Madeleine McCann desapareceu em maio de 2007, em Praia da Luz, Portugal. A Polícia Metropolitana britânica mantém a Operation Grange em cooperação com autoridades portuguesas e alemãs.",
        atualizacao: "2025-06-10",
        fonteNome: "Metropolitan Police — Operation Grange",
        fonte: "https://www.met.police.uk/operation-grange"
    },

    {
        id: "BR-001",
        nome: "Assassinato de Marielle Franco e Anderson Gomes",
        pais: "Brasil",
        bandeira: "🇧🇷",
        continente: "América do Sul",
        ano: 2018,
        categoria: "homicidio",
        status: "condenado",
        statusTexto: "CONDENAÇÕES REGISTRADAS",
        destaque: "CASO DE ALTA REPERCUSSÃO",
        descricao: "A vereadora Marielle Franco e o motorista Anderson Gomes foram assassinados no Rio de Janeiro em março de 2018. Cinco réus foram condenados pelo STF em fevereiro de 2026; recursos foram rejeitados em junho de 2026.",
        atualizacao: "2026-06-22",
        fonteNome: "Supremo Tribunal Federal",
        fonte: "https://noticias.stf.jus.br/postsnoticias/stf-rejeita-recursos-e-mantem-condenacoes-por-assassinato-de-marielle-franco-e-anderson-gomes/"
    },

    {
        id: "FR-001",
        nome: "Caso Xavier Dupont de Ligonnès",
        pais: "França",
        bandeira: "🇫🇷",
        continente: "Europa",
        ano: 2011,
        categoria: "homicidio",
        status: "nao-solucionado",
        statusTexto: "NÃO SOLUCIONADO",
        destaque: "CASO NÃO RESOLVIDO",
        descricao: "Cinco integrantes de uma família foram encontrados mortos em Nantes em 2011. Xavier Dupont de Ligonnès é procurado e permanece desaparecido. A atribuição de responsabilidade deve ser tratada como suspeita, não condenação.",
        atualizacao: "2026-04-03",
        fonteNome: "Le Parisien — Cronologia do caso",
        fonte: "https://www.leparisien.fr/faits-divers/la-nuit-du-meurtre-la-decouverte-des-corps-la-derniere-image-du-fugitif-les-grandes-dates-de-laffaire-dupont-de-ligonnes-03-04-2026-J27GNQSCXJGMNKNKA2O2LVG7KY.php"
    },

    {
        id: "JP-001",
        nome: "Assassinatos da família de Setagaya",
        pais: "Japão",
        bandeira: "🇯🇵",
        continente: "Ásia",
        ano: 2000,
        categoria: "homicidio",
        status: "nao-solucionado",
        statusTexto: "NÃO SOLUCIONADO",
        destaque: "COLD CASE",
        descricao: "Quatro integrantes de uma família foram assassinados em sua residência no distrito de Setagaya, Tóquio, no final de 2000. O caso continua sem solução.",
        atualizacao: "2026-05-14",
        fonteNome: "The Japan Times",
        fonte: "https://www.japantimes.co.jp/news/2026/05/14/japan/crime-legal/setagaya-murder-site-enter-arrest/"
    }

];

window.CASOS = CASOS;
