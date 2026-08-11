import { describe, expect, test } from '@jest/globals';
import IPv4Utils from '../../core/ipv4/utils';

describe('IPv4Utils.limitPrefix', () => {
  test('In range', () => {
    expect(IPv4Utils.limitPrefix(24)).toBe(24);
  });
  test('Out of min', () => {
    expect(IPv4Utils.limitPrefix(-17)).toBe(0);
  });
  test('Out of max', () => {
    expect(IPv4Utils.limitPrefix(33)).toBe(32);
  });
});

describe('IPv4Utils.limitOctet', () => {
  test('In range', () => {
    expect(IPv4Utils.limitOctet(128)).toBe(128);
  });
  test('Out of min', () => {
    expect(IPv4Utils.limitOctet(-17)).toBe(0);
  });
  test('Out of max', () => {
    expect(IPv4Utils.limitOctet(324)).toBe(255);
  });
});

describe('IPv4Utils.limitIPValue', () => {
  test('In range', () => {
    expect(IPv4Utils.limitIPValue(167772160)).toBe(167772160);
  });
  test('Out of min', () => {
    expect(IPv4Utils.limitIPValue(-4294967295)).toBe(0);
  });
  test('Out of max', () => {
    expect(IPv4Utils.limitIPValue(4294967296)).toBe(4294967295);
  });
});

describe('IPv4Utils.isValidMaskOctet', () => {
  test('OK 255', () => {
    expect(IPv4Utils.isValidMaskOctet(255)).toBe(true);
  });
  test('OK 0', () => {
    expect(IPv4Utils.isValidMaskOctet(0)).toBe(true);
  });
  test('Not ok', () => {
    expect(IPv4Utils.isValidMaskOctet(17)).toBe(false);
  });
});

describe('IPv4Utils.isValidPowerOf2', () => {
  test('OK 2^0', () => {
    expect(IPv4Utils.isValidPowerOf2(1)).toBe(true);
  });
  test('OK 2^32', () => {
    expect(IPv4Utils.isValidPowerOf2(2 ** 32)).toBe(true);
  });
  test('Not ok', () => {
    expect(IPv4Utils.isValidPowerOf2(9)).toBe(false);
  });
});

describe('IPv4Utils.validatePrefixString', () => {
  test('OK', () => {
    expect(IPv4Utils.validatePrefixString('27')).toBe(true);
  });
  test('OK /', () => {
    expect(IPv4Utils.validatePrefixString('/16')).toBe(true);
  });
  test('Not ok 1', () => {
    expect(IPv4Utils.validatePrefixString('34')).toBe(false);
  });
  test('Not ok 2', () => {
    expect(IPv4Utils.validatePrefixString('/90')).toBe(false);
  });
  test('Not ok 3', () => {
    expect(IPv4Utils.validatePrefixString('/&s')).toBe(false);
  });
});

describe('IPv4Utils.validateIPv4String', () => {
  test('OK', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1')).toBe(true);
  });
  test('OK /', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1/16', { hasPrefix: true })).toBe(true);
  });
  test('Not ok 1', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1', { hasPrefix: true })).toBe(false);
  });
  test('Not ok 2', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1/24')).toBe(false);
  });
  test('Not ok 3', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5.320')).toBe(false);
  });
  test('Not ok 4', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5')).toBe(false);
  });
  test('Not ok 5', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5/13')).toBe(false);
  });
});

describe('IPv4Utils.validateIPv4String', () => {
  test('OK', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1')).toBe(true);
  });
  test('OK /', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1/16', { hasPrefix: true })).toBe(true);
  });
  test('Not ok 1', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1', { hasPrefix: true })).toBe(false);
  });
  test('Not ok 2', () => {
    expect(IPv4Utils.validateIPv4String('10.0.0.1/24')).toBe(false);
  });
  test('Not ok 3', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5.320')).toBe(false);
  });
  test('Not ok 4', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5')).toBe(false);
  });
  test('Not ok 5', () => {
    expect(IPv4Utils.validateIPv4String('10.0.5/13')).toBe(false);
  });
});

describe('IPv4Utils.validateIPv4Mask', () => {
  test('OK', () => {
    expect(IPv4Utils.validateIPv4Mask('255.255.255.0')).toBe(true);
  });
  test('OK 2', () => {
    expect(IPv4Utils.validateIPv4Mask('255.192.0.0')).toBe(true);
  });
  test('Not ok 1', () => {
    expect(IPv4Utils.validateIPv4Mask('255.255.128.128')).toBe(false);
  });
  test('Not ok 2', () => {
    expect(IPv4Utils.validateIPv4Mask('0.0.255.255')).toBe(false);
  });
  test('Not ok 3', () => {
    expect(IPv4Utils.validateIPv4Mask('255.255.255.256')).toBe(false);
  });
  test('Not ok 4', () => {
    expect(IPv4Utils.validateIPv4Mask('255.255.0')).toBe(false);
  });
  test('Not ok 5', () => {
    expect(IPv4Utils.validateIPv4Mask('255.128.128.0')).toBe(false);
  });
});

