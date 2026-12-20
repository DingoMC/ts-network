# ts-network

Open library for IPv4 variables management, conversions and generation written in TypeScirpt.
This library is primarily focused on operations on IPv4 addresses such as: converting to different formats, validating, subnets calculation and splitting.

## Usage

Since ts-network is an open non-compiled library, the core directory has to be directly copied into the project in order to access the features.

> **All** files from core directory **must** be copied. Otheriwse the library will malfunction and may result in compilation error.

## Tests

Run `npm install --legacy-peer-deps` to install all required packages.

This library contains also a set of unit tests. Run `npm test` to check unit test results.

## IPv4 Features

### 1. [core/ipv4/utils.ts](core/ipv4/utils.ts)

This file contains helper methods for other classes in this library, but can also be used externally. Use by importing `IPv4Utils` class.

```ts
/**
 * Limit prefix value in bounds between 0 and 32
 * @param value Prefix
 */
static limitPrefix(value: number);
```

```ts
/**
 * Limit octet value in bounds between 0 and 255
 * @param value Octet value
 */
static limitOctet(value: number);
```

```ts
/**
 * Limit IPv4 int32 value in bounds between 0.0.0.0 and 255.255.255.255
 * @param value IPv4 value
 */
static limitIPValue(value: number);
```

```ts
/**
 * Check if octet is a valid mask octet
 * @param value Octet value
 */
static isValidMaskOctet(value: number);
```

```ts
/**
 * Check if value is valid prefix power of 2 (Between 2^0 and 2^32).
 * @param value
 */
static isValidPowerOf2(value: number);
```

```ts
/**
 * Check if prefix input is a valid IPv4 prefix (`/` at the beginning is accepted).
 * @param value Prefix string value
 */
static validatePrefixString(value: string);
```

```ts
/**
 * Check if IPv4 string is valid
 * @param address IPv4 string
 * @param options Validation options for IPv4 String
 */
static validateIPv4String(address: string, options?: IValidateIPv4StringOptions);
```

```ts
/**
 * Check if provided address is a valid subnet mask
 * @param mask Address Mask String
 */
static validateIPv4Mask(mask: string);
```

### 2. [core/ipv4/converter.ts](core/ipv4/converter.ts)

This file contains methods, which convert IPv4 address in different formats. Use by importing `IPv4Converter` class.

```ts
/**
 * Convert array of octet values as strings to numbers
 * @param octetsStr
 * @throws Error on invalid number of octets
 */
static octetsStringToInt(octetsStr: string[]);
```

```ts
/**
 * Convert octets values to IPv4 value
 * @param octets Array of octet values
 * @throws Error on invalid number of octets
 */
static octetsToValue(octets: number[]);
```

```ts
/**
 * Convert octet values to IPv4 string x.x.x.x
 * @param octets Octet values
 * @throws Error on invalid number of octets
 */
static octetsToIPString(octets: number[]);
```

```ts
/**
 * Convert IPv4 value to octets
 * @param value IPv4 value
 */
static valueToOctets(value: number);
```

```ts
/**
 * Convert IPv4 value to IPv4 string x.x.x.x
 * @param value IPv4 value
 */
static valueToIPString(value: number);
```

```ts
/**
 * Convert prefix to mask in form of octet values
 * @param prefix IPv4 Prefix
 */
static prefixToMaskOctets(prefix: number);
```

```ts
/**
 * Convert mask octets values to prefix value
 * @param maskOctets Mask Octets
 * @throws Error on invalid number of octets or when provided octets are not representing any mask.
 */
static maskOctetsToPrefix(maskOctets: number[]);
```

```ts
/**
 * Convert IPv4 String (x.x.x.x/yy or x.x.x.x) into prefix and IPv4 value
 * @param ipString IPv4 Address String
 * @throws Error on invalid number of octets
 */
static stringToValueAndPrefix(ipString: string);
```

### 3. [core/ipv4/index.ts](core/ipv4/index.ts)

This file contains main `IPv4` class, with which you can create new IPv4 instances and perform operations.

```ts
/**
 * Create new IPv4 instance using IPv4 String
 */
constructor(address: string);

/**
 * Increment IPv4 value by a `modifier`
 * @param modifier Increment value. Negative value will result in decrementation.
 */
public incrementValue(modifier: number);

/**
 * Decrement IPv4 value by a `modifier`
 * @param modifier Decrement value. Negative value will result in incrementation.
 */
public decrementValue(modifier: number);

/**
 * Get prefix value `[0-32]`
 */
public get prefixInt();

/**
 * Get prefix in CIDR form `/[0-32]`
 */
public get prefixCIDR();

/**
 * Get 32-bit integer value of the IPv4 address
 */
public get numericalValue();

/**
 * Get octet values as an array of 4 integers `[0-255]`
 */
public get octets();

/**
 * Get IPv4 String `x.x.x.x`
 */
public get ip();

/**
 * Get IPv4 String with CIDR prefix `x.x.x.x/yy`
 */
public get ipWithPrefix();

/**
 * Get octet values of a subnet mask as an array of 4 integers `[0-255]`
 */
public get maskOctets();

/**
 * Get IPv4 String of a subnet mask `x.x.x.x`
 */
public get mask();

/**
 * Get 32-bit integer value of the subnet mask
 */
public get maskNumerical();

/**
 * Get octet values of a subnet address as an array of 4 integers `[0-255]`
 */
public get subnetAddrOctets();

/**
 * Get IPv4 String of a subnet address `x.x.x.x`
 */
public get subnetAddr();

/**
 * Get 32-bit integer value of the subnet address
 */
public get subnetAddrNumerical();

/**
 * Get octet values of a broadcast address as an array of 4 integers `[0-255]`
 */
public get broadcastAddrOctets();

/**
 * Get IPv4 String of a broadcast address `x.x.x.x`
 */
public get broadcastAddr();

/**
 * Get 32-bit integer value of the broadcast address
 */
public get broadcastAddrNumerical();

/**
 * Check if stored address is itself a subnet address for stored prefix
 */
public get isAddressSubnetAddress();

/**
 * Check if stored address is itself a broadcast address for stored prefix
 */
public get isAddressBroadcastAddress();

/**
 * Get number of addresses in subnet for stored prefix
 */
public get subnetSize();

/**
 * Check if stored address with prefix is fully included in `other` subnet
 * @param other Subnet to compare to
 */
public belongsToSubnet(other: IPv4);

/**
 * Check if stored address with prefix is overlapping with `other` subnet by any number of addresses
 * @param other Subnet to compare to
 */
public overlapsWithSubnet(other: IPv4);

/**
 * Check if stored address with prefix belongs to IPv4 private address space
 */
public get isPrivateSpace();

/**
 * Check if stored address with prefix belongs to IPv4 Win Link-Local address space
 */
public get isLinkLocal();

/**
 * Check if stored address with prefix belongs to IPv4 Loopback address space
 */
public get isLoopback();

/**
 * Create evenly split `subnets` from stored address with prefix
 * @param subnets Number of subnets
 * @returns Array of subnet addresses' values and new prefix for each subnet
 */
public splitEvenly(subnets: number);
```

### 4. [core/ipv4/math.ts](core/ipv4/math.ts)

This file contains `IPv4Math` class which includes mathematical operations methods on IPv4 addresses.

```ts
/**
 * Get IPv4 Subnet Address Octets
 * @param value IPv4 numerical value
 * @param prefix Subnet prefix
 */
static getSubnetAddressOctets(value: number, prefix: number);
```

```ts
/**
 * Get IPv4 Broadcast Address Octets
 * @param value IPv4 numerical value
 * @param prefix Subnet prefix
 */
static getBroadcastAddressOctets(value: number, prefix: number);
```

```ts
/**
 * Increment IPv4 `value` by a `modifier`
 * @param value IPv4 numerical value
 * @param modifier Increment value. Negative value will result in decrementation.
 */
static incrementIPValue(value: number, modifier: number);
```

```ts
/**
 * Decrement IPv4 `value` by a `modifier`
 * @param value IPv4 numerical value
 * @param modifier Decrement value. Negative value will result in incrementation.
 */
static decrementIPValue(value: number, modifier: number);
```

```ts
/**
 * Check if subnet A is fully inside subnet B
 * @param ipA Any IP inside subnet A
 * @param prefixA prefix of subnet A
 * @param ipB Any IP inside subnet B
 * @param prefixB prefix of subnet B
 */
static subnetABelongsToB(ipA: number, prefixA: number, ipB: number, prefixB: number);
```

```ts
/**
 * Check if subnet A overlaps with B
 * @param ipA Any IP inside subnet A
 * @param prefixA prefix of subnet A
 * @param ipB Any IP inside subnet B
 * @param prefixB prefix of subnet B
 */
static subnetAOverlapsWithB(ipA: number, prefixA: number, ipB: number, prefixB: number);
```

```ts
/**
 * Get subnet size (number of addresses) from a prefix
 * @param prefix subnet prefix
 */
static subnetSize(prefix: number);
```

```ts
/**
 * Split subnet evenly into smaller subnets
 * @param ip Any IP inside subnet
 * @param prefix Subnet prefix
 * @param subnets Number of subnets to split into. Should be valid power of 2.
 * @returns Array of subnet addresses' values and new prefix for each subnet
 * @throws Error on invalid number of subnets, too many subnets or invalid number of octets.
 */
static splitSubnetEvenly(ip: number, prefix: number, subnets: number);
```

```ts
/**
 * Group `addresses` by `subnets` and return a max range between addresses for each subnet
 * @param addresses Addresses in form of `x.x.x.x` or `x.x.x.x/yy`
 * @param subnets Subnets in form of `x.x.x.x` or `x.x.x.x/yy` (No prefix = /32)
 * @param options Options for returning ranges and when no IPs are present.
 * @returns Array of covered address ranges for each subnet
 * @throws Error on invalid address or subnet
 */
static groupAddressesBySubnets(addresses: string[], subnets: string[], options?: IGroupBySubnetsOptions);
```

```ts
/**
 * Group addresses into list of consecutive ranges
 * @param addresses Addresses in form of `x.x.x.x` or `x.x.x.x/yy` (Prefix will be ignored)
 * @param [minNoOfAddrs=3] Minimum number of addresses in order to create a range
 * @returns Array of consecutive ranges for given addresses
 * @throws Error on invalid address or subnet
 */
createConsecutiveRanges(addresses: string[], minNoOfAddrs?: number): string[];
```

### 5. [core/ipv4/constants.ts](core/ipv4/constants.ts)

This file exposes crucial constants for IPv4 addresses.

```ts
export const LOWEST_V4_VALUE;
export const HIGHEST_V4_VALUE;
export const LOWEST_V4_OCTET_VALUE;
export const HIGHEST_V4_OCTET_VALUE;
export const LOWEST_V4_PREFIX;
export const HIGHEST_V4_PREFIX;
export const OCTETS_COUNT_V4;
export const VALID_MASK_OCTETS_V4;
export const PRIVATE_SPACES_V4;
export const LINK_LOCAL_V4;
export const LOOPBACK_V4;
```
