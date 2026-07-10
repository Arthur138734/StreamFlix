/* ==========================================
   STREAMFLIX
   CONFIGURAÇÕES GLOBAIS
========================================== */

const PERFIL_ATUAL =
localStorage.getItem("streamflix_perfil") || "Arthur";

const STORAGE = {

    favoritos:
    `streamflix_${PERFIL_ATUAL}_favoritos`,

    continueAssistindo:
    `streamflix_${PERFIL_ATUAL}_continue`,

    avaliacoes:
    `streamflix_${PERFIL_ATUAL}_avaliacoes`

};