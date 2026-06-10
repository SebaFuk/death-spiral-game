/* === SHARE / SCREENSHOT ===
 * Usa html2canvas vía CDN (cargado en index.html).
 * Genera PNG del death screen, ofrece download + Web Share. */

const ShareEngine = (() => {

  async function captureDeathScreen() {
    const target = document.querySelector('#screen-death .death-box');
    if (!target) throw new Error('Death screen not found');

    if (typeof html2canvas === 'undefined') {
      throw new Error('html2canvas no cargado');
    }

    const canvas = await html2canvas(target, {
      backgroundColor: '#1d1916',
      scale: 2,
      useCORS: true,
      logging: false
    });

    return canvas;
  }

  async function downloadScreenshot(char) {
    try {
      const canvas = await captureDeathScreen();
      const link = document.createElement('a');
      const safeName = (char.name || 'pobre-diablo').replace(/[^a-z0-9]/gi, '_').toLowerCase();
      link.download = `death_spiral_${safeName}_${char.daysAlive}d.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      alert('Error al generar imagen: ' + e.message);
    }
  }

  async function shareScreenshot(char) {
    try {
      const canvas = await captureDeathScreen();

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      const file = new File([blob], `death_spiral_${char.daysAlive}d.png`, { type: 'image/png' });

      const shareText = `${char.name} sobrevivió ${char.daysAlive} días en Death Spiral antes de morir como un boludo. Probá vos. 💀`;

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Death Spiral',
          text: shareText
        });
      } else if (navigator.share) {
        // Sin file share — solo texto
        await navigator.share({
          title: 'Death Spiral',
          text: shareText
        });
        // Y bajamos la imagen aparte
        downloadScreenshot(char);
      } else {
        // Fallback: copiar texto + descargar
        await navigator.clipboard.writeText(shareText);
        downloadScreenshot(char);
        alert('Texto copiado al portapapeles e imagen descargada.\nMandala donde quieras.');
      }
    } catch (e) {
      if (e.name !== 'AbortError') {
        alert('Error al compartir: ' + e.message);
      }
    }
  }

  async function copyTextSummary(char, cause) {
    const causeLabels = {
      physical: 'muerte violenta',
      suicide: 'suicidio',
      mafia: 'ajuste de cuentas',
      accumulated: 'carga acumulada'
    };
    const summary =
      `💀 DEATH SPIRAL — Crónica del Fracaso 💀\n\n` +
      `${char.name}, ${char.age} años\n` +
      `Profesión: ${char.profession}\n` +
      `Sobrevivió: ${char.daysAlive} días\n` +
      `Decisiones lamentables: ${char.choicesMade}\n` +
      `Traumas: ${char.traumas.length}\n` +
      `Causa: ${causeLabels[cause] || 'desconocida'}\n\n` +
      `Que la tierra le sea pesada.`;
    try {
      await navigator.clipboard.writeText(summary);
      return true;
    } catch (e) {
      return false;
    }
  }

  return {
    downloadScreenshot,
    shareScreenshot,
    copyTextSummary
  };
})();
