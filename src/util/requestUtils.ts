/**
 * Broker rebate code.
 * REST sends it as the X-CHANNEL-API-CODE header.
 * UTA WS place-order and batch-place send it as top-level apiCode.
 */
export const CHANNEL_API_CODE = 'hbnni';

export interface CustomFetchRequestInit {
  method: string;
  headers: Record<string, string>;
  body?: string;
  signal?: AbortSignal;
}

export interface CustomFetchResponse {
  status: number;
  statusText: string;
  headers: { forEach(callback: (value: string, key: string) => void): void };
  text(): Promise<string>;
}

export type CustomFetch = (
  url: string,
  init: CustomFetchRequestInit,
) => Promise<CustomFetchResponse>;

export interface RestClientOptions {
  /**
   * Optional fetch-compatible REST transport. Default: unset (axios).
   * Pass native fetch or a wrapper, e.g. for a Cloudflare Workers service binding.
   * Axios-only network options, adapters, agents and interceptors are ignored,
   * except timeout, which uses AbortSignal.timeout() when supported.
   */
  customFetch?: CustomFetch;

  /** Your API key */
  apiKey?: string;

  /** Your API secret */
  apiSecret?: string;

  /** The passphrase you set when creating the API Key (NOT your account password) */
  apiPass?: string;

  /** Set to `true` to connect to testnet. Uses the live environment by default. */
  // testnet?: boolean;

  /**
   * Set to `true` to use Bitget's demo trading: https://www.bitget.com/api-doc/common/demotrading/restapi.
   *
   * Disabled by default.
   */
  demoTrading?: boolean;

  /** Override the max size of the request window (in ms) */
  recvWindow?: number;

  /** Default: false. If true, we'll throw errors if any params are undefined */
  strictParamValidation?: boolean;

  /**
   * Default: true.
   * If true, query string values will be URI Encoded (encodeURIComponent).
   * This prevents sign errors with GET requests containing unusual parameters (spaces, symbols, etc).
   */
  encodeQueryStringValues?: boolean;

  /**
   * Optionally override API protocol + domain
   * e.g baseUrl: 'https://api.bitget.com'
   **/
  baseUrl?: string;

  /** Default: true. whether to try and post-process request exceptions (and throw them). */
  parseExceptions?: boolean;

  /**
   * Enable keep alive for REST API requests (via axios).
   */
  keepAlive?: boolean;

  /**
   * When using HTTP KeepAlive, how often to send TCP KeepAlive packets over sockets being kept alive. Default = 1000.
   * Only relevant if keepAlive is set to true.
   * Default: 1000 (defaults comes from https agent)
   */
  keepAliveMsecs?: number;

  /**
   * Allows you to provide a custom "signMessage" function, e.g. to use node's much faster createHmac method
   *
   * Look in the examples folder for a demonstration on using node's createHmac instead.
   */
  customSignMessageFn?: (message: string, secret: string) => Promise<string>;
}

export function serializeParams<
  T extends Record<string, any> | undefined = object,
>(
  params: T,
  strict_validation = false,
  encodeValues: boolean = true,
  prefixWith: string = '',
): string {
  if (!params) {
    return '';
  }

  const queryString = Object.keys(params)
    .sort()
    .map((key) => {
      const value = params[key];
      if (strict_validation === true && typeof value === 'undefined') {
        throw new Error(
          'Failed to sign API request due to undefined parameter',
        );
      }
      const encodedValue = encodeValues ? encodeURIComponent(value) : value;
      return `${key}=${encodedValue}`;
    })
    .join('&');

  // Only prefix if there's a value
  return queryString ? prefixWith + queryString : queryString;
}

export function getRestBaseUrl(
  useTestnet: boolean,
  restInverseOptions: RestClientOptions,
): string {
  const exchangeBaseUrls = {
    livenet: 'https://api.bitget.com',
    livenet2: 'https://capi.bitget.com',
    testnet: 'https://noTestnet',
  };

  if (restInverseOptions.baseUrl) {
    return restInverseOptions.baseUrl;
  }

  if (useTestnet) {
    return exchangeBaseUrls.testnet;
  }

  return exchangeBaseUrls.livenet;
}

export function isWsPong(msg: any): boolean {
  // bitget
  if (msg?.data === 'pong') {
    return true;
  }
  return false;
}

/**
 * Used to switch how authentication/requests work under the hood (primarily for SPOT since it's different there)
 */
export const REST_CLIENT_TYPE_ENUM = {
  spot: 'spot',
  futures: 'futures',
  broker: 'broker',
  v2: 'v2',
  v3: 'v3',
} as const;
