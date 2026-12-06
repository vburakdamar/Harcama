'use strict';
// Runs only in the app's sandboxed iframe. The image is processed in a local worker;
// the only network resources are the pinned engine and Turkish language model.
if (window.parent !== window) {
  let busy = false;
  window.addEventListener('message', async event => {
    if (event.source !== window.parent || busy || !/^https?:\/\//.test(event.origin)) return;
    const { type, id, image } = event.data || {};
    if (type !== 'akis-ocr-run' || typeof id !== 'string' || !(image instanceof Blob) || image.size > 12 * 1024 * 1024) return;
    busy = true;
    let worker;
    const reply = (type, props = {}) => event.source.postMessage({ type, id, ...props }, event.origin);
    try {
      if (!globalThis.Tesseract) throw Error('OCR engine not loaded');
      worker = await Tesseract.createWorker('tur', 1, {
        workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',
        corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0/',
        langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/tur@1.0.0/4.0.0_best_int',
        cacheMethod: 'none',
        logger: ({ status, progress }) => {
          if (status === 'recognizing text') reply('akis-ocr-progress', { progress });
        },
      });
      // Keep labels and their right-hand amounts on the same receipt line.
      await worker.setParameters({ tessedit_pageseg_mode: Tesseract.PSM.SINGLE_BLOCK });
      const { data } = await worker.recognize(image);
      reply('akis-ocr-result', { text: String(data.text || '').slice(0, 24000), confidence: data.confidence });
    } catch (_) {
      reply('akis-ocr-error');
    } finally {
      if (worker) await worker.terminate().catch(() => {});
      busy = false;
    }
  });
}
