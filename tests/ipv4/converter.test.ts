import { describe, expect, test } from '@jest/globals';
import IPv4Converter from '../../core/ipv4/converter';

describe('IPv4Converter.octetsStringToInt', () => {
  test('Invalid length', () => {
    expect(() => IPv4Converter.octetsStringToInt(['192', '168', '2'])).toThrow(Error);
  });
  test('OK', () => {
    expect(IPv4Converter.octetsStringToInt(['192', '168', '2', '1'])).toStrictEqual([192, 168, 2, 1]);
  });
  test('OK limit outbounds', () => {
    expect(IPv4Converter.octetsStringToInt(['324', '168', '2', '-1'])).toStrictEqual([255, 168, 2, 0]);
  });
});

describe('IPv4Converter.octetsToValue', () => {
  test('Invalid length', () => {
    expect(() => IPv4Converter.octetsToValue([192, 168, 2])).toThrow(Error);
  });
  test('OK', () => {
    expect(IPv4Converter.octetsToValue([192, 168, 2, 1])).toBe(3232236033);
  });
  test('OK limit outbounds', () => {
    expect(IPv4Converter.octetsToValue([324, 168, 2, -1])).toBe(4289200640);
  });
});

describe('IPv4Converter.octetsToIPString', () => {
  test('Invalid length', () => {
    expect(() => IPv4Converter.octetsToIPString([192, 168, 2])).toThrow(Error);
  });
  test('OK', () => {
    expect(IPv4Converter.octetsToIPString([192, 168, 2, 1])).toBe('192.168.2.1');
  });
  test('OK limit outbounds', () => {
    expect(IPv4Converter.octetsToIPString([324, 168, 2, -1])).toBe('255.168.2.0');
  });
});

describe('IPv4Converter.valueToOctets', () => {
  test('OK 1', () => {
    expect(IPv4Converter.valueToOctets(3232236033)).toStrictEqual([192, 168, 2, 1]);
  });
  test('OK 2', () => {
    expect(IPv4Converter.valueToOctets(4289200640)).toStrictEqual([255, 168, 2, 0]);
  });
  test('Negative', () => {
    expect(IPv4Converter.valueToOctets(-16747892)).toStrictEqual([0, 0, 0, 0]);
  });
  test('Too large', () => {
    expect(IPv4Converter.valueToOctets(2.0 ** 64.0)).toStrictEqual([255, 255, 255, 255]);
  });
});

describe('IPv4Converter.valueToIPString', () => {
  test('OK 1', () => {
    expect(IPv4Converter.valueToIPString(3232236033)).toBe('192.168.2.1');
  });
  test('OK 2', () => {
    expect(IPv4Converter.valueToIPString(4289200640)).toBe('255.168.2.0');
  });
  test('Negative', () => {
    expect(IPv4Converter.valueToIPString(-3659282)).toBe('0.0.0.0');
  });
  test('Too large', () => {
    expect(IPv4Converter.valueToIPString(2.0 ** 64.0)).toBe('255.255.255.255');
  });
});

describe('IPv4Converter.prefixToMaskOctets', () => {
  test('OK 1', () => {
    expect(IPv4Converter.prefixToMaskOctets(23)).toStrictEqual([255, 255, 254, 0]);
  });
  test('OK 2', () => {
    expect(IPv4Converter.prefixToMaskOctets(0)).toStrictEqual([0, 0, 0, 0]);
  });
  test('OK 3', () => {
    expect(IPv4Converter.prefixToMaskOctets(32)).toStrictEqual([255, 255, 255, 255]);
  });
  test('Negative', () => {
    expect(IPv4Converter.prefixToMaskOctets(-2)).toStrictEqual([0, 0, 0, 0]);
  });
  test('Too large', () => {
    expect(IPv4Converter.prefixToMaskOctets(34)).toStrictEqual([255, 255, 255, 255]);
  });
});

describe('IPv4Converter.maskOctetsToPrefix', () => {
  test('Invalid length', () => {
    expect(() => IPv4Converter.maskOctetsToPrefix([255, 255, 255])).toThrow(Error);
  });
  test('Not a mask', () => {
    expect(() => IPv4Converter.maskOctetsToPrefix([192, 168, 0])).toThrow(Error);
  });
  test('OK 1', () => {
    expect(IPv4Converter.maskOctetsToPrefix([255, 192, 0, 0])).toBe(10);
  });
  test('OK 2', () => {
    expect(IPv4Converter.maskOctetsToPrefix([255, 255, 255, 255])).toBe(32);
  });
  test('OK 3', () => {
    expect(IPv4Converter.maskOctetsToPrefix([0, 0, 0, 0])).toBe(0);
  });
});

describe('IPv4Converter.stringToValueAndPrefix', () => {
  test('OK 1', () => {
    expect(IPv4Converter.stringToValueAndPrefix('192.168.1.200')).toStrictEqual({ value: 3232235976, prefix: 32 });
  });
  test('OK 2', () => {
    expect(IPv4Converter.stringToValueAndPrefix('192.168.1.200/24')).toStrictEqual({ value: 3232235976, prefix: 24 });
  });
  test('OK 3 - out of bounds', () => {
    expect(IPv4Converter.stringToValueAndPrefix('192.168.1.257/37')).toStrictEqual({ value: 3232236031, prefix: 32 });
  });
  test('Not ok - invalid string', () => {
    expect(() => IPv4Converter.stringToValueAndPrefix('123ujr4k2/32')).toThrow(Error);
  });
  test('Not ok - invalid octets', () => {
    expect(() => IPv4Converter.stringToValueAndPrefix('10.0.1')).toThrow(Error);
  });
});
