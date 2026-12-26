import type { InternalAxiosRequestConfig } from 'axios';

import { RestClientV2 } from '../../src/rest-client-v2.js';
import { RestClientV3 } from '../../src/rest-client-v3.js';

describe.each([
  { name: 'RestClientV2', RestClient: RestClientV2 },
  { name: 'RestClientV3', RestClient: RestClientV3 },
])('$name strict parameter validation', ({ RestClient }) => {
  function createClient(strictParamValidation: boolean) {
    const adapter = jest.fn(async (config: InternalAxiosRequestConfig) => ({
      status: 200,
      statusText: 'OK',
      data: { code: '00000' },
      headers: {},
      config,
    }));
    const client = new RestClient(
      {
        strictParamValidation,
        apiKey: 'test-key',
        apiSecret: 'test-secret',
        apiPass: 'test-passphrase',
        customSignMessageFn: async () => 'test-signature',
      },
      { adapter },
    );
    return { client, adapter };
  }

  it.each(['get', 'getPrivate', 'postPrivate'] as const)(
    'rejects an undefined parameter before sending %s',
    async (method) => {
      const { client, adapter } = createClient(true);
      await expect(
        client[method]('/test', { symbol: undefined }),
      ).rejects.toThrow('undefined parameter: symbol');
      expect(adapter).not.toHaveBeenCalled();
    },
  );

  it('continues to omit undefined parameters in non-strict mode', async () => {
    const { client, adapter } = createClient(false);
    await client.getPrivate('/test', {
      symbol: 'BTCUSDT',
      limit: undefined,
    });
    expect(adapter.mock.calls[0][0].url).toBe(
      'https://api.bitget.com/test?symbol=BTCUSDT',
    );
  });

  it('allows absent params and defined falsy parameter values in strict mode', async () => {
    const { client, adapter } = createClient(true);
    await client.getPrivate('/test');
    await client.getPrivate('/test', { limit: 0, flag: false, label: '' });
    expect(adapter.mock.calls[0][0].url).toBe('https://api.bitget.com/test');
    expect(adapter.mock.calls[1][0].url).toBe(
      'https://api.bitget.com/test?flag=false&label=&limit=0',
    );
  });
});
