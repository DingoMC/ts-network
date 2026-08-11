/**
 * @fileoverview This file contains IPv4 Helper Methods.
 * @copyright DingoMC 2026
 * @author Marcin Basak
 */

import {
  HIGHEST_V4_OCTET_VALUE,
  HIGHEST_V4_PREFIX,
  HIGHEST_V4_VALUE,
  LOWEST_V4_OCTET_VALUE,
  LOWEST_V4_PREFIX,
  LOWEST_V4_VALUE,
  OCTETS_COUNT_V4,
  VALID_MASK_OCTETS_V4,
} from './constants';
import { IValidateIPv4StringOptions } from './types';

/**
 * This class contains helper functions for IPv4 Network library
 */
export default class IPv4Utils {
  /**
   * Limit prefix value in bounds between 0 and 32
   * @param value Prefix
   */
  static limitPrefix(value: number) {
    if (Number.isNaN(value) || value > HIGHEST_V4_PREFIX) return HIGHEST_V4_PREFIX;
    if (value < LOWEST_V4_PREFIX) return LOWEST_V4_PREFIX;
    return value;
  }

  /**
   * Limit octet value in bounds between 0 and 255
   * @param value Octet value
   */
  static limitOctet(value: number) {
    if (Number.isNaN(value) || value < LOWEST_V4_OCTET_VALUE) return LOWEST_V4_OCTET_VALUE;
    if (value > HIGHEST_V4_OCTET_VALUE) return HIGHEST_V4_OCTET_VALUE;
    return value;
  }

  /**
   * Limit IPv4 int32 value in bounds between 0.0.0.0 and 255.255.255.255
   * @param value IPv4 value
   */
  static limitIPValue(value: number) {
    if (Number.isNaN(value) || value < LOWEST_V4_VALUE) return LOWEST_V4_VALUE;
    if (value > HIGHEST_V4_VALUE) return HIGHEST_V4_VALUE;
    return value;
  }

  /**
   * Check if octet is a valid mask octet
   * @param value Octet value
   */
  static isValidMaskOctet(value: number) {
    return VALID_MASK_OCTETS_V4.includes(value);
  }

  /**
   * Check if value is valid prefix power of 2 (Between 2^0 and 2^32).
   * @param value
   */
  static isValidPowerOf2(value: number) {
    for (let i = LOWEST_V4_PREFIX; i <= HIGHEST_V4_PREFIX; i++) {
      if (value === 2 ** i) return true;
    }
    return false;
  }

  /**
   * Check if prefix input is a valid IPv4 prefix (`/` at the beginning is accepted).
   * @param value Prefix string value
   */
  static validatePrefixString(value: string) {
    const p = value.includes('/') ? Number.parseInt(value.substring(1), 10) : Number.parseInt(value, 10);
    if (Number.isNaN(p) || p < LOWEST_V4_PREFIX || p > HIGHEST_V4_PREFIX) return false;
    return true;
  }

  /**
   * Check if IPv4 string is valid
   * @param address IPv4 string
   * @param options Validation options for IPv4 String
   */
  static validateIPv4String(address: string, options?: IValidateIPv4StringOptions) {
    const hasPrefix = options?.hasPrefix ?? false;
    const [ip, prefix] = address.trim().split('/');
    if ((!hasPrefix && prefix?.length) || (hasPrefix && !prefix?.length)) return false;
    if (hasPrefix && !this.validatePrefixString(prefix)) return false;
    const octetsStr = ip.split('.');
    if (octetsStr.length !== OCTETS_COUNT_V4) return false;
    return (
      octetsStr.filter((o) => {
        const oInt = Number.parseInt(o, 10);
        if (Number.isNaN(oInt) || oInt < LOWEST_V4_OCTET_VALUE || oInt > HIGHEST_V4_OCTET_VALUE) return false;
        return true;
      }).length === OCTETS_COUNT_V4
    );
  }

  /**
   * Check if provided address is a valid subnet mask
   * @param mask Address Mask String
   */
  static validateIPv4Mask(mask: string) {
    const octetsStr = mask.split('.');
    if (octetsStr.length !== OCTETS_COUNT_V4) return false;
    const octets = octetsStr.map((v) => Number.parseInt(v, 10));
    if (octets.some((o) => !this.isValidMaskOctet(o))) return false;
    let nextShouldBe0 = false;
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      if (nextShouldBe0 && octets[i] !== 0) return false;
      if (octets[i] < HIGHEST_V4_OCTET_VALUE) nextShouldBe0 = true;
    }
    return true;
  }
}
