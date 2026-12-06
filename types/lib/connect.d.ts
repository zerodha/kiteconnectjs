import { KiteConnectParams, Varieties, AnyObject, Order, MarginOrder, VirtualContractParam, KiteConnectInterface, CancelOrderParams, ExitOrderParams, ModifyOrderParams, PlaceGTTParams, PlaceMFOrderParams, PlaceOrderParams, ConvertPositionParams, Exchanges } from '../interfaces';
/**
 * @classdesc API client class. In production, you may initialise a single instance of this class per `api_key`.
 * This module provides an easy to use abstraction over the HTTP APIs.
 * The HTTP calls have been converted to methods and their JSON responses.
 * See the **[Kite Connect API documentation](https://kite.trade/docs/connect/v3/)**
 * for the complete list of APIs, supported parameters and values, and response formats.
 *
 * Getting started with API
 * ------------------------
 * ~~~~
 *
 * import { KiteConnect } from 'kiteconnect';
 *
 * const apiKey = 'your_api_key'
 * const apiSecret = 'your_api_secret'
 * const requestToken = 'your_request_token'
 *
 * const kc = new KiteConnect({ api_key: apiKey })
 *
 * async function init() {
 *     try {
 *         await generateSession()
 *         await getProfile()
 *     } catch (err) {
 *         console.error(err)
 *     }
 * }
 *
 * async function generateSession() {
 *     try {
 *         const response = await kc.generateSession(requestToken, apiSecret)
 *         kc.setAccessToken(response.access_token)
 *         console.log('Session generated:', response)
 *     } catch (err) {
 *         console.error('Error generating session:', err)
 *     }
 * }
 *
 * async function getProfile() {
 *     try {
 *         const profile = await kc.getProfile()
 *         console.log('Profile:', profile)
 *     } catch (err) {
 *         console.error('Error getting profile:', err)
 *     }
 * }
 * // Initialize the API calls
 * init();
 * ~~~~
 *
 * API promises
 * -------------
 * All API calls return a promise which you can `await` to handle asynchronously.
 *
 * ~~~~
 * try {
 *     const result = await kiteConnectApiCall;
 *     // On success
 * } catch (error) {
 *     // On rejection
 * }
 * ~~~~
 *
 * @constructor
 * @name KiteConnect
 *
 * @param {Object} params Init params.
 * @param {string} params.api_key API key issued to you.
 * @param {string} [params.access_token=null] Token obtained after the login flow in
 *	exchange for the `request_token`. Pre-login, this will default to null,
 *	but once you have obtained it, you should persist it in a database or session to pass
 *	to the Kite Connect class initialisation for subsequent requests.
 * @param {string} [params.root='https://api.kite.trade'] API end point root. Unless you explicitly
 *	want to send API requests to a non-default endpoint, this can be ignored.
 * @param {string} [params.login_uri='https://kite.zerodha.com/connect/login'] Kite connect login url
 * @param {bool}   [params.debug=false] If set to true, will console log requests and responses.
 * @param {number} [params.timeout=7000] Time (milliseconds) for which the API client will wait
 *	for a request to complete before it fails.
 *
 * @example <caption>Initialize KiteConnect object</caption>
 * const kc = new KiteConnect({ api_key: apiKey })
 */
export declare class KiteConnect implements KiteConnectInterface {
    /**
     * @type {string}
     */
    api_key: string;
    /**
     * @type {?(string | null)}
     */
    access_token?: string | null;
    /**
     * @type {?string}
     */
    root?: string;
    /**
     * @type {?string}
     */
    login_uri?: string;
    /**
     * @type {?boolean}
     */
    debug?: boolean;
    /**
     * @type {?number}
     */
    timeout?: number;
    /**
     * @type {?(function | null)}
     */
    session_expiry_hook?: (() => void) | null;
    /**
     * @type {?string}
     */
    default_login_uri?: string;
    /**
     * @private
     * @type {AxiosInstance}
     */
    private requestInstance;
    readonly PRODUCT_MIS: string;
    readonly PRODUCT_CNC: string;
    readonly PRODUCT_NRML: string;
    readonly ORDER_TYPE_MARKET: string;
    readonly ORDER_TYPE_LIMIT: string;
    readonly ORDER_TYPE_SLM: string;
    readonly ORDER_TYPE_SL: string;
    readonly VARIETY_REGULAR: string;
    readonly VARIETY_CO: string;
    readonly VARIETY_AMO: string;
    readonly VARIETY_ICEBERG: string;
    readonly VARIETY_AUCTION: string;
    readonly TRANSACTION_TYPE_BUY: string;
    readonly TRANSACTION_TYPE_SELL: string;
    readonly VALIDITY_DAY: string;
    readonly VALIDITY_IOC: string;
    readonly VALIDITY_TTL: string;
    readonly EXCHANGE_NSE: string;
    readonly EXCHANGE_BSE: string;
    readonly EXCHANGE_NFO: string;
    readonly EXCHANGE_CDS: string;
    readonly EXCHANGE_BCD: string;
    readonly EXCHANGE_BFO: string;
    readonly EXCHANGE_MCX: string;
    readonly MARGIN_EQUITY: string;
    readonly MARGIN_COMMODITY: string;
    readonly STATUS_CANCELLED: string;
    readonly STATUS_REJECTED: string;
    readonly STATUS_COMPLETE: string;
    readonly GTT_TYPE_OCO: string;
    readonly GTT_TYPE_SINGLE: string;
    readonly GTT_STATUS_ACTIVE: string;
    readonly GTT_STATUS_TRIGGERED: string;
    readonly GTT_STATUS_DISABLED: string;
    readonly GTT_STATUS_EXPIRED: string;
    readonly GTT_STATUS_CANCELLED: string;
    readonly GTT_STATUS_REJECTED: string;
    readonly GTT_STATUS_DELETED: string;
    readonly POSITION_TYPE_DAY: string;
    readonly POSITION_TYPE_OVERNIGHT: string;
    /**
     * Creates an instance of KiteConnect.
     *
     * @constructor
     * @param {KiteConnectParams} params - The configuration parameters for initializing the instance.
     */
    constructor(params: KiteConnectParams);
    /**
     * Creates a custom Axios instance with the provided configuration.
     *
     * @private
     * @returns {AxiosInstance} Custom Axios instance
     */
    private createAxiosInstance;
    /**
     * Sets the access token for the API client.
     *
     * @param accessToken The access token to set.
     * @returns {void}
     */
    setAccessToken(accessToken: string): void;
    /**
     * Sets a callback function to be invoked when the session expires.
     *
     * @param cb - The callback function to set as the session expiry hook.
     * @returns void
     */
    setSessionExpiryHook: (cb: Function) => void;
    /**
     * Returns the login URL with the embedded API key.
     *
     * @remarks
     * This method constructs and returns the login URL with the embedded API key.
     *
     * @returns The login URL with the embedded API key.
     */
    getLoginURL(): string;
    /**
     * Generates a session using the provided request token and API secret.
     *
     * @remarks
     * This method generates a session by sending a request to the API with the provided request token and API secret.
     * Upon successful completion, the method resolves with the session details, including the access token. If an error occurs,
     * the method rejects with an error.
     *
     * @param {string} request_token - The request token obtained during the login flow.
     * @param {string} api_secret - The API secret associated with the user's account.
     * @returns {Promise<any>} A promise that resolves when the session generation is successful and rejects if an error occurs.
     */
    generateSession(request_token: string, api_secret: string): Promise<any>;
    /**
     * Invalidates the access token.
     *
     * @remarks
     * This method sends a DELETE request to invalidate the specified access token.
     * If no access token is provided, the method uses the default access token associated with the instance.
     *
     * @param {string} [access_token] - The access token to invalidate. If not provided, the default access token is used.
     * @returns {Promise<boolean>} A promise that resolves when the DELETE request is complete.
     */
    invalidateAccessToken(access_token?: string): Promise<any>;
    /**
     * Renews the access token using the provided refresh token and API secret.
     *
     * @remarks
     * This method sends a request to renew the access token using the given refresh token
     * and API secret. If the renewal is successful, the promise resolves to the renewed
     * access token. If the renewal fails, the promise is rejected with an error message.
     *
     * @param {string} refresh_token - The refresh token used for renewing the access token.
     * @param {string} api_secret - The API secret required for the renewal process.
     * @returns {Promise<any>} A promise that resolves to the renewed access token if successful.
     *          If the renewal fails, the promise is rejected with an error message.
     */
    renewAccessToken(refresh_token: string, api_secret: string): Promise<any>;
    /**
     * Invalidates the specified refresh token.
     *
     * @param  {string} refresh_token - The refresh token to invalidate.
     * @returns A promise that resolves when the DELETE request is complete.
     */
    invalidateRefreshToken: (refresh_token: string) => Promise<void>;
    /**
     * Retrieves the user's profile.
     *
     * @returns {Promise<any>} A promise that resolves with the user's profile data.
     */
    getProfile(): Promise<any>;
    /**
     * Retrieves margin details for the specified segment or all segments.
     *
     * @remarks
     * If a segment is specified, margin details for that segment are retrieved. Otherwise, margin details for all segments are retrieved.
     *
     * @param {?string} segment - Optional. The segment for which to retrieve margin details.
     * @returns {Promise<any>} A promise that resolves with the margin details.
     *          If a segment is specified, the promise resolves with margin details for that segment.
     *          If no segment is specified, the promise resolves with margin details for all segments.
     */
    getMargins(segment?: string): Promise<any>;
    /**
     * Places an order with the specified variety and parameters.
     *
     * When `params.autoslice` is `true`, the backend may split the order into
     * multiple child slices. In that case, the resolved response includes a
     * `children` array, where each entry either carries an `order_id` (slice
     * placed successfully) or an `error` payload (slice failed). Callers should
     * iterate `children` to parse the nested order IDs.
     *
     * @param {Varieties} variety - The variety of the order.
     * @param {PlaceOrderParams} params - The parameters for the order. Set `autoslice: true` to allow automatic slicing for quantities exceeding freeze limits.
     * @returns {Promise<any>} A promise that resolves with the parent `order_id`, and a `children` array of per-slice results when autoslicing is enabled.
     */
    placeOrder(variety: Varieties, params: PlaceOrderParams): Promise<any>;
    /**
     * @param {Varieties} variety  - The variety of the order.
     * @param {(string | number)} order_id - The ID of the order to modify.
     * @param {ModifyOrderParams} params - The parameters for modifying the order.
     * @returns {Promise<any>} A Promise that resolves with the modified order details.
     */
    modifyOrder(variety: Varieties, order_id: string | number, params: ModifyOrderParams): Promise<any>;
    /**
     * @param {Varieties} variety - The variety of the order.
     * @param {(string | number)} order_id - The ID of the order to modify.
     * @param {?CancelOrderParams} [params] - The parameters for cancelling the order.
     * @returns {Promise<any>}
     */
    cancelOrder(variety: Varieties, order_id: string | number, params?: CancelOrderParams): Promise<any>;
    /**
     * @param {Varieties} variety - The variety of the order.
     * @param {string} order_id - The ID of the order to modify.
     * @param {ExitOrderParams} params - The parameters required for exiting the order.
     * @returns {Promise<any>}
     */
    exitOrder(variety: Varieties, order_id: string, params: ExitOrderParams): Promise<any>;
    /**
     * Retrieves orders.
     *
     * @returns {Promise<any>} A Promise that resolves to the retrieved orders.
     */
    getOrders(): Promise<any>;
    /**
     * Retrieves the order history for a given order ID.
     *
     * @param {(string | number)} order_id - The ID of the order to retrieve history for.
     * @returns {Promise<any>} - A Promise that resolves to the order history information.
     *          The resolved value can be of any type.
     */
    getOrderHistory(order_id: string | number): Promise<any>;
    /**
     * Retrieves trades data.
     *
     * @remarks
     * This method retrieves trades data from the server.
     *
     * @returns {Promise<any>} A Promise that resolves with the trades data.
     */
    getTrades(): Promise<any>;
    /**
     * Retrieves the trades associated with a specific order.
     *
     * @param {string | number} order_id - The ID of the order.
     * @returns {Promise<any>} A Promise resolving to the trades associated with the order.
     */
    getOrderTrades(order_id: string | number): Promise<any>;
    /**
     * Calculates margins for the specified orders.
     *
     * @param {MarginOrder[]} orders - The array of orders for which margins are to be calculated.
     * @param {string} [mode='compact'] - The mode for margin calculation (optional).
     * @returns {Promise<any>} - A Promise that resolves with the calculated margins.
     */
    orderMargins(orders: MarginOrder[], mode?: string): Promise<any>;
    /**
     * Retrieves the virtual contract note for the specified orders.
     *
     * @param {VirtualContractParam[]} orders - The array of orders for which to retrieve the virtual contract note.
     * @returns {Promise<any>} A Promise that resolves with the virtual contract note.
     */
    getvirtualContractNote(orders: VirtualContractParam[]): Promise<any>;
    /**
     * Retrieves margin information for a basket of orders.
     *
     * @param {Order[]} orders - The array of orders for which to retrieve margin information.
     * @param {boolean} [consider_positions=true] - Flag indicating whether to consider existing positions.
     * @param {*} [mode='compact'] - The mode of operation. Default is compact.
     * @returns {Promise<any>} - A Promise that resolves to margin information for the basket of orders.
     */
    orderBasketMargins(orders: Order[], consider_positions?: boolean, mode?: string): Promise<any>;
    /**
     * Retrieves the holdings from the portfolio.
     *
     * @returns {Promise<any>} A Promise that resolves with the holdings data.
     */
    getHoldings(): Promise<any>;
    /**
     * Retrieves auction instruments.
     *
     * @remarks
     * This method retrieves auction instruments from the portfolio holdings.
     *
     * @returns {Promise<any>} A Promise that resolves with the auction instruments.
     */
    getAuctionInstruments(): Promise<any>;
    /**
     * Retrieves positions from the portfolio.
     *
     * @returns {Promise<any>} A promise that resolves with the positions data.
     */
    getPositions(): Promise<any>;
    /**
     * Converts a position based on the provided parameters.
     *
     * @param {ConvertPositionParams} params - The parameters for converting the position.
     * @returns {Promise<any>} A Promise that resolves with the result of the conversion.
     *
     */
    convertPosition(params: ConvertPositionParams): Promise<any>;
    /**
     * Retrieves instruments based on the provided exchange.
     *
     * @param {Exchanges} exchange - Exchange name
     * @returns {Promise<any>} - A Promise resolving to the fetched instruments.
     */
    getInstruments(exchange: Exchanges): Promise<any>;
    /**
     * Retrieves Quote data for the specified instruments.
     *
     * @param {(string | string[])} instruments - An array of exchange:tradingsymbol
     * @returns {Promise<any>} A promise that resolves with the quote data for the specified instruments.
     */
    getQuote(instruments: string | string[]): Promise<any>;
    /**
     * Retrieves OHLC (Open, High, Low, Close) data for the specified instruments.
     *
     * @param {(string | string[])} instruments - An array of exchange:tradingsymbol.
     * @returns {Promise<any>} A promise that resolves with the OHLC data for the specified instruments.
     */
    getOHLC(instruments: string | string[]): Promise<any>;
    /**
     * Retrieves the last traded price (LTP) of the specified instruments.
     *
     * @remarks
     * This method fetches the last traded price (LTP) for the provided instruments.
     *
     * @param {(string | string[])} instruments - An array of exchange:tradingsymbol
     * @returns {Promise<any>} The last traded price (LTP) of the specified instruments as a Promise<any>.
     */
    getLTP(instruments: string | string[]): Promise<any>;
    /**
     * Retrieve historical data (candles) for an instrument.
     * For example:
     * ~~~~
     * [{
     * 	date: '2015-02-10T00:00:00+0530',
     * 	open: 277.5,
     * 	high: 290.8,
     * 	low: 275.7,
     * 	close: 287.3,
     * 	volume: 22589681
     * }, ....]
     * ~~~~
     * @param {(number | string)} instrument_token
     * @param {string} interval
     * @param {(string | Date)} from_date - Date string in 'YYYY-MM-DD HH:MM:SS' format or Date object. When using Date objects, the local timezone representation is preserved (no UTC conversion).
     * @param {(string | Date)} to_date - Date string in 'YYYY-MM-DD HH:MM:SS' format or Date object. When using Date objects, the local timezone representation is preserved (no UTC conversion).
     * @param {(number | boolean)} [continuous=false]
     * @param {(number | boolean)} [oi=false]
     * @returns {Promise<any>}
     */
    getHistoricalData(instrument_token: number | string, interval: string, from_date: string | Date, to_date: string | Date, continuous?: number | boolean, oi?: number | boolean): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * @param {?(string | number)} [order_id]
     * @returns {*}
     */
    getMFOrders(order_id?: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {PlaceMFOrderParams} params
     * @returns {*}
     */
    placeMFOrder(params: PlaceMFOrderParams): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {(string | number)} order_id
     * @returns {*}
     */
    cancelMFOrder(order_id: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {?(string | number)} [sip_id]
     * @returns {*}
     */
    getMFSIPS(sip_id?: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {Order} params
     * @returns {*}
     */
    placeMFSIP(params: Order): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {(string | number)} sip_id
     * @param {Order} params
     * @returns {*}
     */
    modifyMFSIP(sip_id: string | number, params: Order): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @param {(string | number)} sip_id
     * @returns {*}
     */
    cancelMFSIP(sip_id: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @returns {*}
     */
    getMFHoldings(): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     *
     *
     * @returns {*}
     */
    getMFInstruments(): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Get GTTs list
     *
     * @returns {Promise<any>}
     */
    getGTTs(): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Get specific GTT history
     *
     * @param {(string | number)} trigger_id
     * @returns {Promise<any>}
     */
    getGTT(trigger_id: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Get API params from user defined GTT params
     *
     * @param {PlaceGTTParams} params
     * @returns {{ condition: { exchange: Exchanges; tradingsymbol: string; trigger_values: {}; last_price: any; }; orders: {}; }}
     */
    private _getGTTPayload;
    /**
     * Place GTT.
     * @param {PlaceGTTParams} params
     * @returns {Promise<any>}
     */
    placeGTT(params: PlaceGTTParams): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Modify GTT Order
     *
     * @param {(string | number)} trigger_id
     * @param {PlaceGTTParams} params
     * @returns {Promise<any>}
     */
    modifyGTT(trigger_id: string | number, params: PlaceGTTParams): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Delete specific GTT order
     *
     * @param {(string | number)} trigger_id
     * @returns {Promise<any>}
     */
    deleteGTT(trigger_id: string | number): Promise<import("axios").AxiosResponse<any, any>>;
    /**
     * Validate postback data checksum
     *
     * @param {AnyObject} postback_data
     * @param {string} api_secret
     * @returns {boolean}
     */
    validatePostback(postback_data: AnyObject, api_secret: string): boolean;
    /**
     *
     * @private
     * @param {string} route
     * @param {?(AnyObject | null)} [params]
     * @param {?(string | null)} [responseType]
     * @param {?AxiosResponseTransformer} [responseTransformer]
     * @param {boolean} [isJSON=false]
     * @returns {*}
     */
    private _get;
    /**
     *
     *
     * @private
     * @param {string} route
     * @param {(AnyObject | null)} params
     * @param {?(string | null)} [responseType]
     * @param {?AxiosResponseTransformer} [responseTransformer]
     * @param {boolean} [isJSON=false]
     * @param {(AnyObject | null)} [queryParams=null]
     * @returns {*}
     */
    private _post;
    /**
     *
     *
     * @private
     * @param {string} route
     * @param {(AnyObject | null)} params
     * @param {?(string | null)} [responseType]
     * @param {?AxiosResponseTransformer} [responseTransformer]
     * @param {boolean} [isJSON=false]
     * @param {*} [queryParams=null]
     * @returns {*}
     */
    private _put;
    /**
     *
     *
     * @private
     * @param {string} route
     * @param {(AnyObject | null)} params
     * @param {?(string | null)} [responseType]
     * @param {?AxiosResponseTransformer} [responseTransformer]
     * @param {boolean} [isJSON=false]
     * @returns {*}
     */
    private _delete;
    /**
     *
     *
     * @private
     * @param {string} route
     * @param {Method} method
     * @param {AnyObject} params
     * @param {?(string | null)} [responseType]
     * @param {?AxiosResponseTransformer} [responseTransformer]
     * @param {?boolean} [isJSON]
     * @param {?(Record<string, any> | null)} [queryParams]
     * @returns {*}
     */
    private request;
    /**
     *
     *
     * @private
     * @param {AnyObject} jsonData
     * @returns {AnyObject}
     */
    private parseHistorical;
    /**
     *
     *
     * @private
     * @param {*} data
     * @param {AnyObject} headers
     * @returns {*}
     */
    private transformInstrumentsResponse;
    /**
     *
     *
     * @private
     * @param {AnyObject} data
     * @returns {AnyObject}
     */
    private formatResponse;
}
