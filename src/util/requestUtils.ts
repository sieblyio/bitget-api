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

// --- BEGIN shared customFetchFn transport ---
/**
 * Shared custom fetch transport skeleton. Keep this block identical across Siebly SDKs so a fix can be copied everywhere.
 *
 * Requires `CustomFetchRequestInit` and `CustomFetchResponse` in scope.
 * URL building, content-type defaults and non-2xx handling stay in each SDK.
 */
export const CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR =
  'customFetchFn does not support binary/multipart request bodies; use the default axios transport for this endpoint';

const CUSTOM_FETCH_FN_UNSUPPORTED_TAGS = [
  '[object ArrayBuffer]',
  '[object SharedArrayBuffer]',
  '[object Blob]',
  '[object File]',
  '[object FormData]',
];

/**
 * Reject binary, multipart and stream values, including nested values.
 * Call it on the original params before signing, and again on the final body.
 */
export function assertCustomFetchFnParamsSupported(
  value: unknown,
  seen: WeakSet<object> = new WeakSet<object>(),
): void {
  if (value === null || typeof value !== 'object' || seen.has(value)) {
    return;
  }
  const candidate = value as Record<string | symbol, unknown>;
  if (
    ArrayBuffer.isView(value) ||
    CUSTOM_FETCH_FN_UNSUPPORTED_TAGS.includes(
      Object.prototype.toString.call(value),
    ) ||
    typeof candidate.pipe === 'function' ||
    typeof candidate.getReader === 'function' ||
    typeof candidate[Symbol.asyncIterator] === 'function'
  ) {
    throw new Error(CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR);
  }
  seen.add(value);
  for (const nestedValue of Object.values(value)) {
    assertCustomFetchFnParamsSupported(nestedValue, seen);
  }
}

export interface CustomFetchFnRequest {
  /** Final request URL, including any query string. */
  url: string;
  method?: string;
  headers?: object | null;
  data?: unknown;
  timeout?: number;
}

export interface CustomFetchFnResult {
  data: any;
  status: number;
  statusText: string;
  headers: Record<string, string>;
}

/**
 * Send one request through a fetch-compatible function and return an axios-like response.
 * Errors thrown by fetchFn are not caught. Non-2xx responses are returned, not thrown.
 */
export async function sendCustomFetchFn(
  fetchFn: (
    url: string,
    init: CustomFetchRequestInit,
  ) => Promise<CustomFetchResponse>,
  request: CustomFetchFnRequest,
): Promise<CustomFetchFnResult> {
  assertCustomFetchFnParamsSupported(request.data);

  const headers: Record<string, string> = {};
  for (const [key, value] of Object.entries(request.headers || {})) {
    if (value !== undefined && value !== null && value !== false) {
      headers[key] = String(value);
    }
  }
  const headerKeys = Object.keys(headers);
  const contentTypeKey = headerKeys.find(
    (key) => key.toLowerCase() === 'content-type',
  );
  if (
    contentTypeKey &&
    headers[contentTypeKey].toLowerCase().includes('multipart/')
  ) {
    throw new Error(CUSTOM_FETCH_FN_UNSUPPORTED_BODY_ERROR);
  }
  if (!headerKeys.some((key) => key.toLowerCase() === 'accept')) {
    headers.Accept = 'application/json, text/plain, */*';
  }

  const init: CustomFetchRequestInit = {
    method: String(request.method || 'GET').toUpperCase(),
    headers,
  };
  if (request.data !== undefined && request.data !== null) {
    init.body =
      typeof request.data === 'string'
        ? request.data
        : JSON.stringify(request.data);
  }
  if (
    request.timeout &&
    typeof AbortSignal !== 'undefined' &&
    typeof AbortSignal.timeout === 'function'
  ) {
    init.signal = AbortSignal.timeout(request.timeout);
  }

  const response = await fetchFn(request.url, init);
  const responseText = await response.text();
  let responseData: any = responseText;
  try {
    responseData = JSON.parse(responseText);
  } catch {
    // Keep non-JSON bodies as text, as axios does.
  }
  const responseHeaders: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    responseHeaders[key.toLowerCase()] = value;
  });
  return {
    data: responseData,
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
  };
}
// --- END shared customFetchFn transport ---

export interface RestClientOptions {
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

  /**
   * Set customFetchFn to use native fetch or a fetch-compatible wrapper instead of axios
   * (e.g. a Workers fetcher adding an AbortSignal or cache: 'no-store'). Default: axios.
   * Axios-only settings (networkOptions, adapters, agents, interceptors) are ignored,
   * except timeout, which uses AbortSignal.timeout() when available.
   */
  customFetchFn?: (
    url: string,
    init: CustomFetchRequestInit,
  ) => Promise<CustomFetchResponse>;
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
