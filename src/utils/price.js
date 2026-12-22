// src/utils/price.js
const RATE = 84;

export const toInr = (usd) => Math.round(usd * RATE);

export const fmt = (usd) => `₹${toInr(usd).toLocaleString('en-IN')}`;