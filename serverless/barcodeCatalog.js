const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

let i2570CatalogPromise;
let c005CatalogPromise;

function loadCatalog(filename) {
  const archivePath = path.join(__dirname, filename);
  return new Promise((resolve, reject) => {
    zlib.gunzip(fs.readFileSync(archivePath), (error, content) => {
      if (error) return reject(error);
      try { resolve(JSON.parse(content.toString('utf8'))); }
      catch (parseError) { reject(parseError); }
    });
  });
}

function getI2570Catalog() {
  if (!i2570CatalogPromise) {
    i2570CatalogPromise = loadCatalog('barcodeCatalogI2570.json.gz');
  }
  return i2570CatalogPromise;
}

function getC005Catalog() {
  if (!c005CatalogPromise) {
    c005CatalogPromise = loadCatalog('barcodeCatalog.json.gz');
  }
  return c005CatalogPromise;
}

function mapBarcodeProduct(barcode, row, dataset) {
  const [name, category, brand, extra] = row;
  const isI2570 = dataset === 'I2570';
  return {
    barcode, name, brand,
    category: category || '기타 식품',
    defaultLocation: '펜트리/수납장',
    standardPrice: null,
    unit: '1개',
    ...(isI2570 ? { productReportNo: extra || '' } : { shelfLife: extra || '' }),
    imageUrl: '',
    source: `식품안전나라 ${dataset} 상품정보`,
  };
}

async function lookupBarcode(barcode) {
  const normalized = String(barcode || '').trim();
  const preferredRow = (await getI2570Catalog())[normalized];
  if (preferredRow) return mapBarcodeProduct(normalized, preferredRow, 'I2570');

  const existingRow = (await getC005Catalog())[normalized];
  return existingRow ? mapBarcodeProduct(normalized, existingRow, 'C005') : null;
}

module.exports = { lookupBarcode };
