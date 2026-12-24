import { RestClientV2 } from '../../src/rest-client-v2.js';
import { sucessEmptyResponseObject } from '../response.util.js';

describe('Bitget Public REST API Endpoints', () => {
  const api = new RestClientV2();

  describe('public endpoints', () => {
    it('should succeed making a GET request without params', async () => {
      const res = await api.getServerTime();
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should succeed making a GET request with params', async () => {
      const res = await api.getSpotTicker({ symbol: 'BTCUSDT' });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return announcements and a pagination cursor', async () => {
      const res = await api.getAnnouncements({
        language: 'en_US',
        limit: '1',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
      expect(res.data.list).toHaveLength(1);
      expect(res.data.list[0]).toMatchObject({
        annId: expect.any(String),
        annType: expect.any(String),
        annSubType: expect.any(String),
        createdTime: expect.any(String),
      });
      expect(res.data.cursor).toBe(res.data.list[0].annId);
    });

    it('should return orderbook data', async () => {
      const res = await api.getSpotOrderBookDepth({
        symbol: 'BTCUSDT',
        type: 'step0',
        limit: '20',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return candles data', async () => {
      const res = await api.getSpotCandles({
        symbol: 'BTCUSDT',
        granularity: '1min',
        limit: '100',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return recent trades', async () => {
      const res = await api.getSpotRecentTrades({
        symbol: 'BTCUSDT',
        limit: '20',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return historic trades', async () => {
      const res = await api.getSpotHistoricTrades({
        symbol: 'BTCUSDT',
        limit: '20',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return funding rate data', async () => {
      const res = await api.getFuturesCurrentFundingRate({
        symbol: 'BTCUSDT',
        productType: 'USDT-FUTURES',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return open interest data', async () => {
      const res = await api.getFuturesOpenInterest({
        symbol: 'BTCUSDT',
        productType: 'USDT-FUTURES',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });

    it('should return contract config', async () => {
      const res = await api.getFuturesContractConfig({
        symbol: 'BTCUSDT',
        productType: 'USDT-FUTURES',
      });
      expect(res).toMatchObject(sucessEmptyResponseObject());
    });
  });
});
