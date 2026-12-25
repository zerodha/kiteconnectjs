'use strict';

import * as path from 'path';
import * as fs from 'fs';
import { expect } from 'chai';
//@ts-ignore
import { KiteTicker } from '../lib/ticker';


// Ticker binary packets
const ltpPacket = 'ltpMode_binary.packet';
const quotePacket = 'quoteMode_binary.packet';
const fullPacket  = 'fullMode_binary.packet';

function testTicker() {
    //@ts-ignore
    const ticker = new KiteTicker({
        api_key: 'api_key',
        access_token: 'access_token',
    });

    // Fetch ltp mode tick data
    describe('ltpModeTick', function() {
        it('Fetch ltp mode tick data', () => {
            const tickData = ticker.parseBinary(toArrayBuffer(ltpPacket));
            expect(tickData).to.be.an('array');
            expect(tickData[0].mode).to.equal('ltp');
            expect(tickData).to.have.nested.property('[0].instrument_token');
            expect(tickData).to.have.nested.property('[0].last_price');
        })
    });
    
    // Fetch quote mode tick data
    describe('quoteModeTick', function() {
        it('Fetch quote mode tick data', () => {
            const tickData = ticker.parseBinary(toArrayBuffer(quotePacket));
            expect(tickData).to.be.an('array');
            expect(tickData[0].mode).to.equal('quote');
            expect(tickData).to.have.nested.property('[0].instrument_token');
            expect(tickData).to.have.nested.property('[0].ohlc');
            expect(tickData).to.have.nested.property('[0].volume_traded');
            
        })
    });

    // Fetch Full mode tick data
    describe('fullModeTick', function() {
        it('Fetch full mode tick data', () => {
            const tickData = ticker.parseBinary(toArrayBuffer(fullPacket));
            expect(tickData).to.be.an('array');
            expect(tickData[0].mode).to.equal('full');
            expect(tickData).to.have.nested.property('[0].exchange_timestamp');
            expect(tickData).to.have.nested.property('[0].last_trade_time');
            expect(tickData).to.have.nested.property('[0].depth');
            
        })
    });
}

// Read binary packets
function readBufferPacket(fileName: string) {
    const rawData = fs.readFileSync(path.join(__dirname, './', fileName));
    return rawData;
}

// Convert buffer to binary buffer array
function toArrayBuffer(tickerMode: string) {
    const buf = readBufferPacket(tickerMode);
    const ab = new ArrayBuffer(buf.length);
    const view = new Uint8Array(ab);
    for (let i = 0; i < buf.length; ++i) {
        view[i] = buf[i];
    }
    return ab;
}


// Ticker disconnect and reconnect lifecycle
//
// These tests run the ticker in a child process because the bug under test
// calls process.exit(), which would otherwise terminate the test runner.
import { spawn } from 'child_process';

function runTickerScript(script: string, timeoutMs: number): Promise<{ code: number | null, output: string }> {
    return new Promise((resolve) => {
        const child = spawn(process.execPath, ['-e', script], { cwd: path.join(__dirname, '..') });
        let output = '';
        child.stdout.on('data', (d) => { output += d.toString(); });
        child.stderr.on('data', (d) => { output += d.toString(); });
        const timer = setTimeout(() => { child.kill(); }, timeoutMs);
        child.on('exit', (code) => {
            clearTimeout(timer);
            resolve({ code, output });
        });
    });
}

const serverPrelude = `
const WebSocketServer = require('ws').Server;
const { KiteTicker } = require('./dist/lib/ticker');
`;

describe('tickerDisconnect', function() {
    this.timeout(15000);

    it('disconnect() closes the socket without exiting the process', async () => {
        const script = serverPrelude + `
const wss = new WebSocketServer({ port: 0 }, () => {
  const port = wss.address().port;
  const t = new KiteTicker({ api_key: 'k', access_token: 't', root: 'ws://127.0.0.1:' + port, reconnect: true });
  t.on('connect', () => { setTimeout(() => { t.disconnect(); }, 100); });
  t.on('noreconnect', () => { console.log('noreconnect'); });
  t.connect();
  setTimeout(() => { console.log('alive'); wss.close(); process.exit(0); }, 1500);
});
`;
        const result = await runTickerScript(script, 10000);
        expect(result.output).to.contain('alive');
        expect(result.output).to.not.contain('noreconnect');
        expect(result.code).to.equal(0);
    });

    it('auto reconnect works again after disconnect() and a later connect()', async () => {
        const script = serverPrelude + `
let conns = 0;
const wss = new WebSocketServer({ port: 0 }, () => {
  const port = wss.address().port;
  const t = new KiteTicker({ api_key: 'k', access_token: 't', root: 'ws://127.0.0.1:' + port, reconnect: true });
  t.on('connect', () => {
    conns++;
    if (conns === 1) {
      setTimeout(() => { t.disconnect(); setTimeout(() => { t.connect(); }, 200); }, 100);
    } else if (conns === 2) {
      setTimeout(() => { for (const c of wss.clients) c.terminate(); }, 100);
    } else if (conns === 3) {
      console.log('reconnected');
    }
  });
  t.on('reconnect', () => { console.log('reconnect'); });
  t.connect();
  setTimeout(() => { console.log('alive'); wss.close(); process.exit(0); }, 5000);
});
`;
        const result = await runTickerScript(script, 12000);
        expect(result.output).to.contain('reconnect');
        expect(result.output).to.contain('reconnected');
        expect(result.output).to.contain('alive');
        expect(result.code).to.equal(0);
    });
});

describe('tickerReconnectLimit', function() {
    this.timeout(20000);

    it('fires noreconnect without exiting the process when retries are exhausted', async () => {
        const script = serverPrelude + `
const t = new KiteTicker({ api_key: 'k', access_token: 't', root: 'ws://127.0.0.1:1', reconnect: true, max_retry: 1 });
t.on('noreconnect', () => { console.log('noreconnect'); });
t.connect();
setTimeout(() => { console.log('alive'); process.exit(0); }, 6000);
`;
        const result = await runTickerScript(script, 15000);
        expect(result.output).to.contain('noreconnect');
        expect(result.output).to.contain('alive');
        expect(result.code).to.equal(0);
    });
});

// Run ticker tests
testTicker()