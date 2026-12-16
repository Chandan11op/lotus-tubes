import fs from 'fs';
import path from 'path';
import {
  INDIVIDUAL_PDF_DIR,
  MASTER_PDF_DIR,
  MASTER_CATALOGUE_FILENAME,
  PRODUCT_SLUG_TO_PDF
} from '../utils/catalogueMap.js';
import { successResponse, errorResponse } from '../utils/responseHandler.js';

function streamPdf(req, res, filePath, downloadName) {
  if (!filePath || !fs.existsSync(filePath)) {
    return errorResponse(res, 'Requested catalogue PDF not found.', 404);
  }
  const isDownload = req.query.download === '1' || req.query.download === 'true';
  const disposition = isDownload ? 'attachment' : 'inline';

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `${disposition}; filename="${downloadName}"`);
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  return res.sendFile(filePath);
}

export const listCatalogues = (req, res) => {
  try {
    const individualFiles = fs.existsSync(INDIVIDUAL_PDF_DIR)
      ? fs.readdirSync(INDIVIDUAL_PDF_DIR).filter((f) => f.toLowerCase().endsWith('.pdf')).sort()
      : [];

    const masterPath = path.join(MASTER_PDF_DIR, MASTER_CATALOGUE_FILENAME);
    const masterExists = fs.existsSync(masterPath);
    const masterSize = masterExists ? fs.statSync(masterPath).size : 0;

    return successResponse(res, {
      master: {
        filename: MASTER_CATALOGUE_FILENAME,
        available: masterExists,
        sizeBytes: masterSize,
        viewUrl: '/api/catalogues/master',
        downloadUrl: '/api/catalogues/master?download=1'
      },
      individualCount: individualFiles.length,
      individual: individualFiles.map((filename) => ({
        filename,
        sizeBytes: fs.statSync(path.join(INDIVIDUAL_PDF_DIR, filename)).size,
        viewUrl: `/api/catalogues/individual/${filename}`,
        downloadUrl: `/api/catalogues/individual/${filename}?download=1`
      })),
      productMapping: PRODUCT_SLUG_TO_PDF
    });
  } catch (err) {
    return errorResponse(res, 'Failed to list catalogues', 500);
  }
};

export const serveIndividualCatalogue = (req, res) => {
  const rawName = String(req.params.filename || '');
  const safeName = path.basename(rawName);
  if (!safeName || !safeName.toLowerCase().endsWith('.pdf') || safeName !== rawName) {
    return errorResponse(res, 'Invalid catalogue filename.', 400);
  }

  const resolvedPath = path.resolve(INDIVIDUAL_PDF_DIR, safeName);
  if (!resolvedPath.startsWith(INDIVIDUAL_PDF_DIR)) {
    return errorResponse(res, 'Forbidden path.', 403);
  }

  return streamPdf(req, res, resolvedPath, safeName);
};

export const serveMasterCatalogue = (req, res) => {
  const masterPath = path.join(MASTER_PDF_DIR, MASTER_CATALOGUE_FILENAME);
  return streamPdf(req, res, masterPath, 'Lotus-Tubes-Master-Catalogue.pdf');
};
