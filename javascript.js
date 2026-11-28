
"use strict";

// ========================================
// TRACE.OSINT — NAVEGAÇÃO
// BY LUT DEV
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const navLinks = document.querySelectorAll(".nav-link");

    // MENU MOBILE
    const menuButton = document.getElementById("menuButton");

    if (menuButton && sidebar) {
        menuButton.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    // NAVEGAÇÃO
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(item => item.classList.remove("active"));

            link.classList.add("active");

            if (sidebar) {
                sidebar.classList.remove("open");
            }
        });
    });

    // ATUALIZA MENU CONFORME A SEÇÃO VISÍVEL
    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && sections.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const sectionId = entry.target.id;

                navLinks.forEach(link => {
                    const target = link.getAttribute("href");

                    link.classList.toggle(
                        "active",
                        target === `#${sectionId}`
                    );
                });
            });
        }, {
            rootMargin: "-20% 0px -65% 0px"
        });

        sections.forEach(section => observer.observe(section));
    }

    // FECHA MENU AO CLICAR FORA
    document.addEventListener("click", event => {
        if (!sidebar || !sidebar.classList.contains("open")) return;

        const clicouNoMenu = sidebar.contains(event.target);
        const clicouNoBotao = menuButton && menuButton.contains(event.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            sidebar.classList.remove("open");
        }
    });

    console.log("TRACE.OSINT — Navegação carregada.");
});
