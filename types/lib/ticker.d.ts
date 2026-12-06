import WebSocket from 'ws';
import { KiteTickerInterface, KiteTickerParams, Tick, KiteTickerEvents, KiteTickerEventCallbacks } from '../interfaces';
/**
 * @classdesc
 * Ticker client class. The WebSocket client for connecting to Kite connect streaming quotes service.
 *
 * Getting started:
 * ---------------------------
 *
 * ~~~~
 * import { KiteTicker } from "kiteconnect";
 *
 * const apiKey = 'your_api_key';
 * const accessToken = 'generated_access_token';
 *
 * const ticker = new KiteTicker({
 *     api_key: apiKey,
 *     access_token: accessToken
 * });
 *
 * ticker.connect();
 * ticker.on('ticks', onTicks);
 * ticker.on('connect', subscribe);
 * ticker.on('disconnect', onDisconnect);
 * ticker.on('error', onError);
 * ticker.on('close', onClose);
 * ticker.on('order_update', onTrade);
 * ticker.on('message', onMessage);
 *
 * function onTicks(ticks: Tick[]): void {
 *     console.log("Ticks", ticks);
 * }
 *
 * function subscribe(): void {
 *     const tokens = [738561, 256265];
 *     ticker.subscribe(tokens);
 *     ticker.setMode(ticker.modeFull, tokens);
 * }
 *
 * function onDisconnect(error: Error): void {
 *     console.log("Closed connection on disconnect", error);
 * }
 *
 * function onError(error: Error): void {
 *     console.log("Closed connection on error", error);
 * }
 *
 * function onClose(reason: string): void {
 *     console.log("Closed connection on close", reason);
 * }
 *
 * function onTrade(order: any): void {
 *     console.log("Order update", order);
 * }
 *
 * function onMessage(binaryData: ArrayBuffer): void {
 *     console.log("Binary message received", binaryData);
 * }
 * ~~~~
 *
 * -------------
 * ~~~~
 * [{
 *     tradable: true,
 *     mode: 'full',
 *     instrument_token: 738561,
 *     last_price: 2940.7,
 *     last_traded_quantity: 1,
 *     average_traded_price: 2933.55,
 *     volume_traded: 2827705,
 *     total_buy_quantity: 213779,
 *     total_sell_quantity: 425119,
 *     ohlc: { open: 2915, high: 2949, low: 2910.35, close: 2913.35 },
 *     change: 0.9387818147493404,
 *     last_trade_time: 2024-06-12T07:16:09.000Z,
 *     exchange_timestamp: 2024-06-12T07:16:09.000Z,
 *     oi: 0,
 *     oi_day_high: 0,
 *     oi_day_low: 0,
 *     depth: { buy: [Array], sell: [Array] }
 *   },
 *   {
 *     tradable: false,
 *     mode: 'full',
 *     instrument_token: 256265,
 *     last_price: 23406.85,
 *     ohlc: { high: 23441.95, low: 23295.95, open: 23344.45, close: 23264.85 },
 *     change: 0.6103628435171514,
 *     exchange_timestamp: 2024-06-12T07:16:09.000Z
 *   }
 * ]
 * ~~~~
 *
 * Auto reconnection is enabled by default and it can be disabled by passing `reconnect` param while initialising `KiteTicker`. Auto reonnection mechanism is based on [Exponential backoff](https://en.wikipedia.org/wiki/Exponential_backoff) algorithm in which
 * next retry interval will be increased exponentially. `max_delay` and `max_tries` params can be used to tweak
 * the alogrithm where `max_delay` is the maximum delay after which subsequent reconnection interval will become constant and
 * `max_tries` is maximum number of retries before it quits reconnection.
 * For example if `max_delay` is 60 seconds and `max_tries` is 50 then the first reconnection interval starts from
 * minimum interval which is 2 seconds and keep increasing up to 60 seconds after which it becomes constant and when reconnection attempt
 * is reached upto 50 then it stops reconnecting.
 * Callback `reconnect` will be called with current reconnect attempt and next reconnect interval and
 * `on_noreconnect` is called when reconnection attempts reaches max retries.
 *
 * Here is an example demonstrating auto reconnection.
 * -------------
 * ~~~~
 * import { KiteTicker } from "kiteconnect";
 *
 * const apiKey = 'your_api_key';
 * const accessToken = 'generated_access_token';
 * const ticker = new KiteTicker({
 *     api_key: 'api_key',
 *     access_token: 'access_token'
 * })
 * ticker.autoReconnect(true, 10, 5);
 * ticker.connect();
 * ticker.on('ticks', onTicks);
 * ticker.on('connect', subscribe);
 * ticker.on('noreconnect', () => {
 *     console.log('noreconnect')
 * })
 * ticker.on('reconnect', (reconnect_count:any, reconnect_interval:any) => {
 *     console.log('Reconnecting: attempt - ', reconnect_count, ' interval - ', reconnect_interval)
 * })
 * ticker.on('message', onMessage);
 *
 * function onTicks(ticks: Tick[]) {
 *     console.log('Ticks', ticks)
 * }
 *
 * function subscribe() {
 *     const items = [738561]
 *     ticker.subscribe(items)
 *     ticker.setMode(ticker.modeFull, items)
 * }
 *
 * function onMessage(binaryData: ArrayBuffer) {
 *     console.log('Raw binary message received:', binaryData);
 *     // Process raw binary data if needed
 * }
 * ~~~~
 *
 * @constructor
 * @name KiteTicker
 * @param {Object} params
 * @param {string} params.api_key API key issued you.
 * @param {string} params.access_token Access token obtained after successful login flow.
 * @param {bool}   [params.reconnect] Enable/Disable auto reconnect. Enabled by default.
 * @param {number} [params.max_retry=50] is maximum number re-connection attempts. Defaults to 50 attempts and maximum up to 300 attempts.
 * @param {number} [params.max_delay=60] in seconds is the maximum delay after which subsequent re-connection interval will become constant. Defaults to 60s and minimum acceptable value is 5s.
 * @param {string} [params.root='wss://websocket.kite.trade/'] Kite websocket root.
 */
export declare class KiteTicker implements KiteTickerInterface {
    /**
     * @type {string}
     */
    modeFull: string;
    /**
     * @type {string}
     */
    modeQuote: string;
    /**
     * @type {string}
     */
    modeLTP: string;
    /**
     * @type {string}
     */
    api_key: string;
    /**
     * @type {string}
     */
    access_token: string;
    /**
     * @type {?boolean}
     */
    reconnect?: boolean;
    /**
     * @type {?number}
     */
    max_retry?: number;
    /**
     * @type {?number}
     */
    max_delay?: number;
    /**
     * @type {string}
     */
    root: string;
    /**
     * Creates an instance of KiteTicker.
     *
     * @constructor
     * @param {KiteTickerParams} params
     */
    constructor(params: KiteTickerParams);
    /**
     * @param  {bool} t
     * @param  {number} [max_retry=50]
     * @param  {number} [max_delay=60]
     */
    autoReconnect(t: boolean, max_retry: number, max_delay: number): void;
    /**
     * Establishes a WebSocket connection to the server.
     *
     * This method creates a WebSocket connection using the provided credentials and options.
     * If a connection is already established or in the process of being established, this method does nothing.
     *
     * @returns {void}
     */
    connect(): void;
    attemptReconnection(): void;
    /**
     * @param {?WebSocket.CloseEvent} [e]
     * @returns {void}
     */
    triggerDisconnect(e?: WebSocket.CloseEvent): void;
    /**
     * This method closes the WebSocket connection if it is currently open.
     * It checks the readyState to ensure that the connection is not
     * already in the process of closing or closed.
     */
    disconnect(): void;
    /**
     * Checks if the WebSocket connection is currently open.
     *
     * This method returns a boolean value indicating whether a WebSocket connection is currently open.
     *
     * @returns {boolean} A boolean value indicating whether the WebSocket connection is open.
     */
    connected(): boolean;
    /**
     * Bind a callback function to an event.
     *
     * @param {KiteTickerEvents} e - The event name
     * @param {Function} callback - The callback function
     */
    on<T extends KiteTickerEvents>(e: T, callback: KiteTickerEventCallbacks[T]): void;
    /**
     *
     * @param {(string[] | number[])} tokens
     * @returns {{}}
     */
    subscribe(tokens: string[] | number[]): string[] | number[];
    /**
     *
     * @param {(string[] | number[])} tokens
     * @returns {{}}
     */
    unsubscribe(tokens: string[] | number[]): string[] | number[];
    /**
     *
     * @param {string} mode
     * @param {(string[] | number[])} tokens
     * @returns {{}}
     */
    setMode(mode: string, tokens: string[] | number[]): string[] | number[];
    /**
     *
     *
     * @param {ArrayBuffer} binpacks
     * @returns {{}}
     */
    parseBinary(binpacks: ArrayBuffer): Tick[];
}
