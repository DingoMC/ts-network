/**
 * @fileoverview This file contains IPv4 Conversion Methods.
 * @copyright DingoMC 2026
 * @author Marcin Basak
 */

import { HIGHEST_V4_OCTET_VALUE, HIGHEST_V4_PREFIX, LOWEST_V4_OCTET_VALUE, LOWEST_V4_PREFIX, OCTETS_COUNT_V4 } from './constants';
import IPv4Utils from './utils';

/**
 * This class contains conversion functions for IPv4 Network library
 */
export default class IPv4Converter {
  /**
   * Convert array of octet values as strings to numbers
   * @param octetsStr
   * @throws Error on invalid number of octets
   */
  static octetsStringToInt(octetsStr: string[]) {
    if (octetsStr.length !== OCTETS_COUNT_V4) {
      throw new Error(`Invalid number of octets. Expected: ${OCTETS_COUNT_V4}, got ${octetsStr.length}.`);
    }
    return octetsStr.map((o) => IPv4Utils.limitOctet(Number.parseInt(o, 10)));
  }

  /**
   * Convert octets values to IPv4 value
   * @param octets Array of octet values
   * @throws Error on invalid number of octets
   */
  static octetsToValue(octets: number[]) {
    if (octets.length !== OCTETS_COUNT_V4) {
      throw new Error(`Invalid number of octets. Expected: ${OCTETS_COUNT_V4}, got ${octets.length}.`);
    }
    let v = 0;
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      v += IPv4Utils.limitOctet(octets[i]) * (HIGHEST_V4_OCTET_VALUE + 1) ** (OCTETS_COUNT_V4 - 1 - i);
    }
    return v;
  }

  /**
   * Convert octet values to IPv4 string x.x.x.x
   * @param octets Octet values
   * @throws Error on invalid number of octets
   */
  static octetsToIPString(octets: number[]) {
    if (octets.length !== OCTETS_COUNT_V4) {
      throw new Error(`Invalid number of octets. Expected: ${OCTETS_COUNT_V4}, got ${octets.length}.`);
    }
    return octets.map((o) => IPv4Utils.limitOctet(o).toFixed(0)).join('.');
  }

  /**
   * Convert IPv4 value to octets
   * @param value IPv4 value
   */
  static valueToOctets(value: number) {
    const octets: number[] = [];
    let tempV = IPv4Utils.limitIPValue(value);
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      const octetMultiplier = (HIGHEST_V4_OCTET_VALUE + 1) ** (OCTETS_COUNT_V4 - 1 - i);
      const o = Math.floor(tempV / octetMultiplier);
      octets.push(o);
      tempV -= o * octetMultiplier;
    }
    return octets;
  }

  /**
   * Convert IPv4 value to IPv4 string x.x.x.x
   * @param value IPv4 value
   */
  static valueToIPString(value: number) {
    const octets: number[] = [];
    let tempV = IPv4Utils.limitIPValue(value);
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      const octetMultiplier = (HIGHEST_V4_OCTET_VALUE + 1) ** (OCTETS_COUNT_V4 - 1 - i);
      const o = Math.floor(tempV / octetMultiplier);
      octets.push(o);
      tempV -= o * octetMultiplier;
    }
    return octets.map((o) => o.toFixed(0)).join('.');
  }

  /**
   * Convert prefix to mask in form of octet values
   * @param prefix IPv4 Prefix
   */
  static prefixToMaskOctets(prefix: number) {
    const prefixL = IPv4Utils.limitPrefix(prefix);
    if (prefixL === HIGHEST_V4_PREFIX) {
      return [HIGHEST_V4_OCTET_VALUE, HIGHEST_V4_OCTET_VALUE, HIGHEST_V4_OCTET_VALUE, HIGHEST_V4_OCTET_VALUE];
    }
    const maskMod = 2 ** (1 + ((31 - prefixL) % 8));
    const modAtOctet = Math.floor(prefixL / 8);
    const octets: number[] = [];
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      if (i < modAtOctet) octets.push(HIGHEST_V4_OCTET_VALUE);
      else if (i === modAtOctet) octets.push(HIGHEST_V4_OCTET_VALUE + 1 - maskMod);
      else octets.push(LOWEST_V4_OCTET_VALUE);
    }
    return octets;
  }

  /**
   * Convert mask octets values to prefix value
   * @param maskOctets Mask Octets
   * @throws Error on invalid number of octets or when provided octets are not representing any mask.
   */
  static maskOctetsToPrefix(maskOctets: number[]) {
    if (maskOctets.length !== OCTETS_COUNT_V4) {
      throw new Error(`Invalid number of octets. Expected: ${OCTETS_COUNT_V4}, got ${maskOctets.length}.`);
    }
    const octets = maskOctets.map((o) => IPv4Utils.limitOctet(o));
    for (let i = LOWEST_V4_PREFIX; i <= HIGHEST_V4_PREFIX; i++) {
      const expected = this.prefixToMaskOctets(i);
      if (expected.filter((v, j) => v === octets[j]).length === OCTETS_COUNT_V4) return i;
    }
    throw new Error(`Octets ${octets.map((v) => v.toFixed(0)).join('.')} is not a subnet mask.`);
  }

  /**
   * Convert IPv4 String (x.x.x.x/yy or x.x.x.x) into prefix and IPv4 value
   * @param ipString IPv4 Address String
   * @throws Error on invalid number of octets
   */
  static stringToValueAndPrefix(ipString: string) {
    const [ip, prf] = ipString.trim().split('/');
    let prefix = 32;
    if (prf?.length && !Number.isNaN(Number.parseInt(prf, 10))) prefix = IPv4Utils.limitPrefix(Number.parseInt(prf, 10));
    const oct = ip.split('.');
    if (oct.length !== OCTETS_COUNT_V4) {
      throw new Error(`Invalid number of octets. Expected: ${OCTETS_COUNT_V4}, got ${oct.length}.`);
    }
    return { prefix, value: this.octetsToValue(this.octetsStringToInt(oct)) };
  }
}
