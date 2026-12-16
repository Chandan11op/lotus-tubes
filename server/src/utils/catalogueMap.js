import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const INDIVIDUAL_PDF_DIR = path.resolve(
  __dirname,
  '../../../client/catalogue/catalogues-print/individual/pdf'
);

export const MASTER_PDF_DIR = path.resolve(
  __dirname,
  '../../../client/catalogue/catalogues-print/master'
);

export const MASTER_CATALOGUE_FILENAME = 'lotus-tubes-master-catalogue.pdf';

/**
 * Exact verified mapping from product slug -> individual PDF filename
 * inside client/catalogue/catalogues-print/individual/pdf/
 */
export const PRODUCT_SLUG_TO_PDF = {
  'ss-316l-ep-pipe': '01-ss-316l-ep-sanitary-pipe.pdf',
  'ss-304-ep-pipe': '02-ss-304-ep-sanitary-pipe.pdf',
  'ss-316l-mp-pipe': '03-ss-316l-mp-sanitary-pipe.pdf',
  'ss-304-mp-pipe': '04-ss-304-mp-sanitary-pipe.pdf',
  'ss-316l-seamless-sanitary-tube': '05-ss-316l-seamless-sanitary-tube.pdf',
  'ss-304-seamless-sanitary-tube': '06-ss-304-seamless-dairy-tube.pdf',
  'ss-304-dairy-tube': '06-ss-304-seamless-dairy-tube.pdf',
  'ss-304-sanitary-pipe': '04-ss-304-mp-sanitary-pipe.pdf',
  'ss-316l-sanitary-pipe': '03-ss-316l-mp-sanitary-pipe.pdf',
  'ss-sanitary-90-bend': '07-ss-sanitary-90-bend.pdf',
  'ss-sanitary-45-bend': '08-ss-sanitary-45-bend.pdf',
  'ss-tc-bend': '09-ss-tc-bend.pdf',
  'ss-sanitary-equal-tee': '10-ss-sanitary-equal-tee.pdf',
  'ss-sanitary-reducing-tee': '11-ss-sanitary-reducing-tee.pdf',
  'ss-sanitary-cross-y-fitting': '12-ss-sanitary-cross-y-fitting.pdf',
  'ss-sanitary-concentric-reducer': '13-ss-sanitary-concentric-reducer.pdf',
  'ss-sanitary-eccentric-reducer': '14-ss-sanitary-eccentric-reducer.pdf',
  'ss-sanitary-end-cap-flange': '15-ss-sanitary-end-cap-flange.pdf',
  'ss-sanitary-hose-nipple-transition': '16-ss-sanitary-hose-nipple-transition.pdf',
  'ss-tri-clamp-ferrule': '17-ss-tri-clamp-ferrule.pdf',
  'ss-tri-clamp-clamp': '18-ss-tri-clamp-heavy-clamp.pdf',
  'ss-sms-union': '19-ss-sms-union.pdf',
  'ss-din-11851-union': '20-ss-din-11851-union.pdf',
  'ss-pipe-holder-clamp': '21-ss-pipe-holder-clamp.pdf',
  'silicone-tri-clamp-gasket': '22-silicone-epdm-tc-gasket.pdf',
  'epdm-tri-clamp-gasket': '22-silicone-epdm-tc-gasket.pdf',
  'ptfe-tri-clamp-gasket': '23-ptfe-viton-nbr-gasket.pdf',
  'viton-tri-clamp-gasket': '23-ptfe-viton-nbr-gasket.pdf',
  'ss-sanitary-butterfly-valve': '24-ss-butterfly-valve.pdf',
  'ss-3-piece-ball-valve-tc': '25-ss-3pc-ball-valve-tc.pdf',
  'ss-2pc-barstock-mini-ball-valve': '26-ss-2pc-barstock-mini-ball-valve.pdf',
  'ss-316l-diaphragm-valve': '27-ss-316l-diaphragm-valve.pdf',
  'ss-zero-dead-leg-block-valve': '28-ss-zero-dead-leg-block-valve.pdf',
  'ss-sanitary-non-return-valve': '29-ss-non-return-check-valve.pdf',
  'ss-sanitary-sampling-valve': '30-ss-aseptic-sampling-valve.pdf',
  'pneumatic-sanitary-ball-valve': '31-pneumatic-ball-butterfly-valve.pdf',
  'pneumatic-diaphragm-valve': '32-pneumatic-diaphragm-valve.pdf',
  'ss-flush-bottom-valve': '33-ss-flush-bottom-valve.pdf',
  'ss-sanitary-spray-ball': '34-ss-spray-ball.pdf',
  'ss-inline-sight-glass': '35-ss-inline-sight-glass.pdf',
  'ss-sanitary-pipe-spool': '36-ss-manhole-custom-spools.pdf'
};

/**
 * Resolves the verified catalogue PDF file path (on disk) and public API path for a product slug or name.
 * Falls back to the master catalogue PDF if no individual PDF matches.
 */
export function resolveProductCataloguePdf(slugOrName = '') {
  const key = String(slugOrName || '').trim().toLowerCase();

  let filename = PRODUCT_SLUG_TO_PDF[key] || null;

  if (!filename && key) {
    // Fuzzy keyword match against individual PDFs
    const normalizedKey = key.replace(/[^a-z0-9]+/g, '-');
    for (const [slug, pdfFile] of Object.entries(PRODUCT_SLUG_TO_PDF)) {
      if (normalizedKey.includes(slug) || slug.includes(normalizedKey)) {
        filename = pdfFile;
        break;
      }
    }
  }

  if (filename) {
    const absPath = path.join(INDIVIDUAL_PDF_DIR, filename);
    if (fs.existsSync(absPath)) {
      return {
        isIndividual: true,
        filename,
        absPath,
        apiPath: `/api/catalogues/individual/${filename}`,
        staticPath: `/catalogues/individual/${filename}`
      };
    }
  }

  const masterAbsPath = path.join(MASTER_PDF_DIR, MASTER_CATALOGUE_FILENAME);
  return {
    isIndividual: false,
    filename: MASTER_CATALOGUE_FILENAME,
    absPath: fs.existsSync(masterAbsPath) ? masterAbsPath : null,
    apiPath: '/api/catalogues/master',
    staticPath: `/catalogues/master/${MASTER_CATALOGUE_FILENAME}`
  };
}
