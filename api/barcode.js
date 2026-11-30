const { lookupBarcode } = require('../serverless/barcodeCatalog');

module.exports = async (request, response) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (request.method === 'OPTIONS') {
    response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return response.status(204).end();
  }
  const barcode = String(request.query.barcode || '').replace(/\s/g, '');
  if (!/^\d{8,14}$/.test(barcode)) {
    return response.status(400).json({ error: '8~14자리 숫자 바코드를 입력해 주세요.' });
  }
  try {
    const data = await lookupBarcode(barcode);
    if (!data) return response.status(404).json({ error: '상품 데이터에서 바코드를 찾지 못했습니다.' });
    return response.status(200).json({ success: true, source: data.source, data });
  } catch (error) {
    return response.status(500).json({ error: '상품 바코드 데이터를 읽지 못했습니다.' });
  }
};
