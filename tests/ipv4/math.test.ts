import { describe, expect, test } from '@jest/globals';
import IPv4Converter from '../../core/ipv4/converter';
import IPv4Math from '../../core/ipv4/math';

describe('IPv4Math.getSubnetAddressOctets', () => {
  test('Subnet /24', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/24');
    expect(IPv4Math.getSubnetAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 0]);
  });
  test('Subnet /32', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/32');
    expect(IPv4Math.getSubnetAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 200]);
  });
  test('Subnet /17', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/17');
    expect(IPv4Math.getSubnetAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 0, 0]);
  });
  test('Address is subnet', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.getSubnetAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 0]);
  });
  test('Address is broadcast', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.255/23');
    expect(IPv4Math.getSubnetAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 0, 0]);
  });
});

describe('IPv4Math.getBroadcastAddressOctets', () => {
  test('Subnet /24', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/24');
    expect(IPv4Math.getBroadcastAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 255]);
  });
  test('Subnet /32', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/32');
    expect(IPv4Math.getBroadcastAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 200]);
  });
  test('Subnet /17', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200/17');
    expect(IPv4Math.getBroadcastAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 127, 255]);
  });
  test('Address is subnet', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.getBroadcastAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 255]);
  });
  test('Address is broadcast', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.255/23');
    expect(IPv4Math.getBroadcastAddressOctets(addr.value, addr.prefix)).toStrictEqual([192, 168, 1, 255]);
  });
});

describe('IPv4Math.incrementIPValue', () => {
  test('Increment OK', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, 1))).toBe('192.168.1.201');
  });
  test('Increment OK - octet overflow', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, 56))).toBe('192.168.2.0');
  });
  test('Increment 0', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, 0))).toBe('192.168.1.200');
  });
  test('Increment negative', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, -3))).toBe('192.168.1.197');
  });
  test('Increment negative - octet overflow', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, -201))).toBe('192.168.0.255');
  });
  test('Increment out of max', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('255.255.255.255');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, 2))).toBe('255.255.255.255');
  });
  test('Increment out of min', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('0.0.0.0');
    expect(IPv4Converter.valueToIPString(IPv4Math.incrementIPValue(addr.value, -2))).toBe('0.0.0.0');
  });
});

describe('IPv4Math.decrementIPValue', () => {
  test('Decrement OK', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, 1))).toBe('192.168.1.199');
  });
  test('Decrement OK - octet overflow', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.10');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, 20))).toBe('192.168.0.246');
  });
  test('Decrement 0', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, 0))).toBe('192.168.1.200');
  });
  test('Decrement negative', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, -3))).toBe('192.168.1.203');
  });
  test('Decrement negative - octet overflow', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, -60))).toBe('192.168.2.4');
  });
  test('Decrement out of max', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('255.255.255.255');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, -2))).toBe('255.255.255.255');
  });
  test('Decrement out of min', () => {
    const addr = IPv4Converter.stringToValueAndPrefix('0.0.0.0');
    expect(IPv4Converter.valueToIPString(IPv4Math.decrementIPValue(addr.value, 2))).toBe('0.0.0.0');
  });
});

describe('IPv4Math.subnetABelongsToB', () => {
  test('Single address in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Subnet in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.62/30');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Same addresses', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.200/32');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Same subnets', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200/24');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Single address not in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.0.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(false);
  });
  test('Subnet not in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.0.62/30');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(false);
  });
  test('Subnets inverted', () => {
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.62/30');
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetABelongsToB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(false);
  });
});

describe('IPv4Math.subnetAOverlapsWithB', () => {
  test('Single address in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Subnet in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.62/30');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Same addresses', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.200/32');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Same subnets', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.200/24');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
  test('Single address not in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.0.200');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(false);
  });
  test('Subnet not in subnet', () => {
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.0.62/30');
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(false);
  });
  test('Subnets inverted', () => {
    const addr2 = IPv4Converter.stringToValueAndPrefix('192.168.1.62/30');
    const addr1 = IPv4Converter.stringToValueAndPrefix('192.168.1.1/24');
    expect(IPv4Math.subnetAOverlapsWithB(addr1.value, addr1.prefix, addr2.value, addr2.prefix)).toBe(true);
  });
});

describe('IPv4Math.subnetSize', () => {
  test('Subnet /32', () => {
    expect(IPv4Math.subnetSize(32)).toStrictEqual(1);
  });
  test('Subnet /24', () => {
    expect(IPv4Math.subnetSize(24)).toStrictEqual(256);
  });
  test('Subnet /17', () => {
    expect(IPv4Math.subnetSize(17)).toStrictEqual(32768);
  });
  test('Subnet /0', () => {
    expect(IPv4Math.subnetSize(0)).toStrictEqual(4294967296);
  });
});

describe('IPv4Math.splitSubnetEvenly', () => {
  test('Subnet /24 into 1 subnet', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('192.168.1.0/24');
    const { subnetAddrs, prefix } = IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 1);
    const subnetAddrsStr = subnetAddrs.map((v) => IPv4Converter.valueToIPString(v));
    expect({ subnetAddrsStr, prefix }).toStrictEqual({
      subnetAddrsStr: ['192.168.1.0'],
      prefix: 24,
    });
  });
  test('Subnet /17 into 2 subnets', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('192.168.0.0/17');
    const { subnetAddrs, prefix } = IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 2);
    const subnetAddrsStr = subnetAddrs.map((v) => IPv4Converter.valueToIPString(v));
    expect({ subnetAddrsStr, prefix }).toStrictEqual({
      subnetAddrsStr: ['192.168.0.0', '192.168.64.0'],
      prefix: 18,
    });
  });
  test('Subnet /8 into 4 subnets', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('10.0.0.0/8');
    const { subnetAddrs, prefix } = IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 4);
    const subnetAddrsStr = subnetAddrs.map((v) => IPv4Converter.valueToIPString(v));
    expect({ subnetAddrsStr, prefix }).toStrictEqual({
      subnetAddrsStr: ['10.0.0.0', '10.64.0.0', '10.128.0.0', '10.192.0.0'],
      prefix: 10,
    });
  });
  test('Subnet /30 into 4 subnets', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('172.16.0.0/30');
    const { subnetAddrs, prefix } = IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 4);
    const subnetAddrsStr = subnetAddrs.map((v) => IPv4Converter.valueToIPString(v));
    expect({ subnetAddrsStr, prefix }).toStrictEqual({
      subnetAddrsStr: ['172.16.0.0', '172.16.0.1', '172.16.0.2', '172.16.0.3'],
      prefix: 32,
    });
  });
  test('Error - Subnet /30 into 8 subnets', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('172.16.0.0/30');
    expect(() => IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 8)).toThrow(Error);
  });
  test('Error - subnets not power of 2', () => {
    const subnet = IPv4Converter.stringToValueAndPrefix('172.16.0.0/30');
    expect(() => IPv4Math.splitSubnetEvenly(subnet.value, subnet.prefix, 5)).toThrow(Error);
  });
});

describe('IPv4Math.groupAddressesBySubnets', () => {
  const subnets = ['10.0.0.0/24', '172.16.0.0/24', '192.168.1.0/24'];
  test('OK', () => {
    expect(
      IPv4Math.groupAddressesBySubnets(
        ['10.0.0.1', '172.16.0.4', '10.0.0.3', '192.168.1.123', '172.16.0.1', '10.0.0.5', '192.168.1.1', '192.168.1.244'],
        subnets
      )
    ).toStrictEqual(['10.0.0.1 - 10.0.0.5', '172.16.0.1 - 172.16.0.4', '192.168.1.1 - 192.168.1.244']);
  });
  test('OK - custom delimiter', () => {
    expect(
      IPv4Math.groupAddressesBySubnets(
        ['10.0.0.1', '172.16.0.4', '10.0.0.3', '192.168.1.123', '172.16.0.1', '10.0.0.5', '192.168.1.1', '192.168.1.244'],
        subnets,
        { delimiter: ' : ' }
      )
    ).toStrictEqual(['10.0.0.1 : 10.0.0.5', '172.16.0.1 : 172.16.0.4', '192.168.1.1 : 192.168.1.244']);
  });
  test('OK - with single address', () => {
    expect(
      IPv4Math.groupAddressesBySubnets(['10.0.0.1', '172.16.0.4', '10.0.0.3', '192.168.1.123', '10.0.0.5', '192.168.1.1', '192.168.1.244'], subnets)
    ).toStrictEqual(['10.0.0.1 - 10.0.0.5', '172.16.0.4', '192.168.1.1 - 192.168.1.244']);
  });
  test('OK - with no addresses', () => {
    expect(
      IPv4Math.groupAddressesBySubnets(['10.0.0.1', '10.0.0.3', '192.168.1.123', '10.0.0.5', '192.168.1.1', '192.168.1.244'], subnets)
    ).toStrictEqual(['10.0.0.1 - 10.0.0.5', '-', '192.168.1.1 - 192.168.1.244']);
  });
  test('OK - with no addresses custom', () => {
    expect(
      IPv4Math.groupAddressesBySubnets(['10.0.0.1', '10.0.0.3', '192.168.1.123', '10.0.0.5', '192.168.1.1', '192.168.1.244'], subnets, {
        onNoIPs: 'N/A',
      })
    ).toStrictEqual(['10.0.0.1 - 10.0.0.5', 'N/A', '192.168.1.1 - 192.168.1.244']);
  });
});

describe('IPv4Math.createConsecutiveRanges', () => {
  test('OK', () => {
    expect(
      IPv4Math.createConsecutiveRanges([
        '10.0.0.1',
        '172.16.0.2',
        '10.0.0.2',
        '192.168.1.123',
        '172.16.0.1',
        '10.0.0.3',
        '192.168.1.124',
        '192.168.1.244',
      ])
    ).toStrictEqual(['10.0.0.1-10.0.0.3', '172.16.0.1-172.16.0.2', '192.168.1.123-192.168.1.124', '192.168.1.244']);
  });
});
