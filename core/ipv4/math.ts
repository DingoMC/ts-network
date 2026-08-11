/**
 * @fileoverview This file contains IPv4 Calculation Methods.
 * @copyright DingoMC 2026
 * @author Marcin Basak
 */

import { HIGHEST_V4_OCTET_VALUE, HIGHEST_V4_PREFIX, LOWEST_V4_OCTET_VALUE, OCTETS_COUNT_V4 } from './constants';
import IPv4Converter from './converter';
import { IGroupBySubnetsOptions } from './types';
import IPv4Utils from './utils';

/**
 * This class contains calculation functions for IPv4 Network library
 */
export default class IPv4Math {
  /**
   * Get IPv4 Subnet Address Octets
   * @param value IPv4 numerical value
   * @param prefix Subnet prefix
   */
  static getSubnetAddressOctets(value: number, prefix: number) {
    const prefixL = IPv4Utils.limitPrefix(prefix);
    if (prefixL === HIGHEST_V4_PREFIX) return IPv4Converter.valueToOctets(value);
    const maskMod = 2 ** (1 + ((31 - prefixL) % 8));
    const modAtOctet = Math.floor(prefixL / 8);
    const octets: number[] = IPv4Converter.valueToOctets(value);
    const subnetOctets: number[] = [];
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      if (i < modAtOctet) subnetOctets.push(octets[i]);
      else if (i === modAtOctet) subnetOctets.push(octets[i] - (octets[i] % maskMod));
      else subnetOctets.push(LOWEST_V4_OCTET_VALUE);
    }
    return subnetOctets;
  }

  /**
   * Get IPv4 Broadcast Address Octets
   * @param value IPv4 numerical value
   * @param prefix Subnet prefix
   */
  static getBroadcastAddressOctets(value: number, prefix: number) {
    const prefixL = IPv4Utils.limitPrefix(prefix);
    if (prefixL === HIGHEST_V4_PREFIX) return IPv4Converter.valueToOctets(value);
    const maskMod = 2 ** (1 + ((31 - prefixL) % 8));
    const modAtOctet = Math.floor(prefixL / 8);
    const octets: number[] = IPv4Converter.valueToOctets(value);
    const broadcastOctets: number[] = [];
    for (let i = 0; i < OCTETS_COUNT_V4; i++) {
      if (i < modAtOctet) broadcastOctets.push(octets[i]);
      else if (i === modAtOctet) broadcastOctets.push(octets[i] - (octets[i] % maskMod) + maskMod - 1);
      else broadcastOctets.push(HIGHEST_V4_OCTET_VALUE);
    }
    return broadcastOctets;
  }

  /**
   * Increment IPv4 `value` by a `modifier`
   * @param value IPv4 numerical value
   * @param modifier Increment value. Negative value will result in decrementation.
   */
  static incrementIPValue(value: number, modifier: number) {
    return IPv4Utils.limitIPValue(value + modifier);
  }

  /**
   * Decrement IPv4 `value` by a `modifier`
   * @param value IPv4 numerical value
   * @param modifier Decrement value. Negative value will result in incrementation.
   */
  static decrementIPValue(value: number, modifier: number) {
    return IPv4Utils.limitIPValue(value - modifier);
  }

  /**
   * Check if subnet A is fully inside subnet B
   * @param ipA Any IP inside subnet A
   * @param prefixA prefix of subnet A
   * @param ipB Any IP inside subnet B
   * @param prefixB prefix of subnet B
   */
  static subnetABelongsToB(ipA: number, prefixA: number, ipB: number, prefixB: number) {
    const sA = IPv4Converter.octetsToValue(this.getSubnetAddressOctets(ipA, prefixA));
    const sB = IPv4Converter.octetsToValue(this.getSubnetAddressOctets(ipB, prefixB));
    if (sA < sB) return false;
    const bA = IPv4Converter.octetsToValue(this.getBroadcastAddressOctets(ipA, prefixA));
    const bB = IPv4Converter.octetsToValue(this.getBroadcastAddressOctets(ipB, prefixB));
    return bA <= bB;
  }

  /**
   * Check if subnet A overlaps with B
   * @param ipA Any IP inside subnet A
   * @param prefixA prefix of subnet A
   * @param ipB Any IP inside subnet B
   * @param prefixB prefix of subnet B
   */
  static subnetAOverlapsWithB(ipA: number, prefixA: number, ipB: number, prefixB: number) {
    const sA = IPv4Converter.octetsToValue(this.getSubnetAddressOctets(ipA, prefixA));
    const sB = IPv4Converter.octetsToValue(this.getSubnetAddressOctets(ipB, prefixB));
    const bA = IPv4Converter.octetsToValue(this.getBroadcastAddressOctets(ipA, prefixA));
    const bB = IPv4Converter.octetsToValue(this.getBroadcastAddressOctets(ipB, prefixB));
    return sA <= bB && sB <= bA;
  }

  /**
   * Get subnet size (number of addresses) from a prefix
   * @param prefix subnet prefix
   */
  static subnetSize(prefix: number) {
    return 2 ** (HIGHEST_V4_PREFIX - IPv4Utils.limitPrefix(prefix));
  }

  /**
   * Split subnet evenly into smaller subnets
   * @param ip Any IP inside subnet
   * @param prefix Subnet prefix
   * @param subnets Number of subnets to split into. Should be valid power of 2.
   * @returns Array of subnet addresses' values and new prefix for each subnet
   * @throws Error on invalid number of subnets, too many subnets or invalid number of octets.
   */
  static splitSubnetEvenly(ip: number, prefix: number, subnets: number) {
    if (!IPv4Utils.isValidPowerOf2(subnets)) {
      throw new Error(`Number of subnets should be a power of 2. Got ${subnets.toFixed(0)}.`);
    }
    const bitsToReserve = Math.log2(subnets);
    const newPrefix = prefix + bitsToReserve;
    if (newPrefix > HIGHEST_V4_PREFIX) {
      throw new Error(`Too many subnets for prefix ${prefix.toFixed(0)}. Got ${subnets}.`);
    }
    let currValue = IPv4Converter.octetsToValue(this.getSubnetAddressOctets(ip, prefix));
    const subnetAddrs: number[] = [];
    for (let i = 0; i < subnets; i++) {
      subnetAddrs.push(currValue);
      currValue = this.incrementIPValue(currValue, this.subnetSize(newPrefix));
    }
    return { subnetAddrs, prefix: newPrefix };
  }

  /**
   * Group `addresses` by `subnets` and return a max range between addresses for each subnet
   * @param addresses Addresses in form of `x.x.x.x` or `x.x.x.x/yy`
   * @param subnets Subnets in form of `x.x.x.x` or `x.x.x.x/yy` (No prefix = /32)
   * @param options Options for returning ranges and when no IPs are present.
   * @returns Array of covered address ranges for each subnet
   * @throws Error on invalid address or subnet
   */
  static groupAddressesBySubnets(addresses: string[], subnets: string[], options?: IGroupBySubnetsOptions) {
    const delimiter = options?.delimiter ?? ' - ';
    const onNoIPs = options?.onNoIPs ?? '-';
    return subnets.map((s) => {
      const subnet = IPv4Converter.stringToValueAndPrefix(s);
      const addrs = addresses
        .map((a) => IPv4Converter.stringToValueAndPrefix(a))
        .filter((a) => this.subnetABelongsToB(a.value, a.prefix, subnet.value, subnet.prefix))
        .sort((a, b) => a.value - b.value);
      if (!addrs.length) return onNoIPs;
      const first = IPv4Converter.valueToIPString(addrs[0].value);
      if (addrs.length === 1) return first;
      const last = IPv4Converter.valueToIPString(addrs.at(-1)?.value ?? 0);
      return `${first}${delimiter}${last}`;
    });
  }

  /**
   * Group addresses into list of consecutive ranges
   * @param addresses Addresses in form of `x.x.x.x` or `x.x.x.x/yy` (Prefix will be ignored)
   * @returns Array of consecutive ranges for given addresses
   * @throws Error on invalid address or subnet
   */
  static createConsecutiveRanges(addresses: string[]) {
    if (addresses.length <= 1) return [...addresses];
    const rawValues = addresses.map((a) => IPv4Converter.stringToValueAndPrefix(a).value).toSorted((a, b) => a - b);
    const ranges: string[] = [];
    let start = '';
    let startNum = -1;
    const size = rawValues.length;
    let consecutive = 0;
    for (let i = 0; i < size; i++) {
      const curr = rawValues[i];
      const currStr = IPv4Converter.valueToIPString(curr);
      if (i === 0) {
        start = currStr;
        startNum = curr;
      } else if (i === size - 1) {
        if (curr === startNum + 1 + consecutive) {
          consecutive++;
          if (consecutive > 1) {
            ranges.push(`${start}-${currStr}`);
          } else {
            ranges.push(start, currStr);
          }
        } else if (consecutive > 0) {
          const prevStr = IPv4Converter.valueToIPString(rawValues[i - 1]);
          ranges.push(`${start}-${prevStr}`, currStr);
        } else {
          ranges.push(start, currStr);
        }
      } else if (curr === startNum + 1 + consecutive) {
        consecutive++;
      } else if (consecutive > 0) {
        const prevStr = IPv4Converter.valueToIPString(rawValues[i - 1]);
        ranges.push(`${start}-${prevStr}`);
        start = currStr;
        startNum = curr;
        consecutive = 0;
      } else {
        ranges.push(start);
        start = currStr;
        startNum = curr;
      }
    }
    return ranges;
  }
}
