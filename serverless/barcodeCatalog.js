const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

let catalogPromise;

function getBarcodeCatalog() {
  if (!catalogPromise) {
    const archivePath = path.join(__dirname, 'barcodeCatalog.json.gz');
    catalogPromise = new Promise((resolve, reject) => {
      zlib.gunzip(fs.readFileSync(archivePath), (error, content) => {
        if (error) return reject(error);
        try { resolve(JSON.parse(content.toString('utf8'))); }
        catch (parseError) { reject(parseError); }
      });
    });
  }
  return catalogPromise;
}

function mapBarcodeProduct(barcode, row) {
  const [name, category, brand, shelfLife] = row;
  return {
    barcode, name, brand,
    category: category || '기타 식품',
    defaultLocation: '펜트리/수납장',
    standardPrice: null,
    unit: '1개',
    shelfLife: shelfLife || '',
    imageUrl: '',
    source: '식품안전나라 C005 상품정보',
  };
}

async function lookupBarcode(barcode) {
  const normalized = String(barcode || '').trim();
  const row = (await getBarcodeCatalog())[normalized];
  return row ? mapBarcodeProduct(normalized, row) : null;
}

module.exports = { lookupBarcode };
