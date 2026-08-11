/**
 * @fileoverview This file contains IPv4 constants.
 * @copyright DingoMC 2026
 * @author Marcin Basak
 */

export const LOWEST_V4_VALUE = 0;
export const HIGHEST_V4_VALUE = 2 ** 32 - 1;
export const LOWEST_V4_OCTET_VALUE = 0;
export const HIGHEST_V4_OCTET_VALUE = 255;
export const LOWEST_V4_PREFIX = 0;
export const HIGHEST_V4_PREFIX = 32;
export const OCTETS_COUNT_V4 = 4;
export const VALID_MASK_OCTETS_V4 = [255, 254, 252, 248, 240, 224, 192, 128, 0];

export const PRIVATE_SPACES_V4 = ['10.0.0.0/8', '172.16.0.0/12', '192.168.0.0/16'];
export const LINK_LOCAL_V4 = '169.254.0.0/16';
export const LOOPBACK_V4 = '127.0.0.0/8';
