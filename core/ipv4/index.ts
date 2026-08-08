import { LINK_LOCAL_V4, LOOPBACK_V4, PRIVATE_SPACES_V4 } from './constants';
import IPv4Converter from './converter';
import IPv4Math from './math';

export default class IPv4 {
  private _val: number = 0;

  private readonly _prefix: number = 32;

  constructor(address: string) {
    const { prefix, value } = IPv4Converter.stringToValueAndPrefix(address);
    this._prefix = prefix;
    this._val = value;
  }

  /**
   * Increment IPv4 value by a `modifier`
   * @param modifier Increment value. Negative value will result in decrementation.
   */
  public incrementValue(modifier: number) {
    this._val = IPv4Math.incrementIPValue(this._val, modifier);
    return this;
  }

  /**
   * Decrement IPv4 value by a `modifier`
   * @param modifier Decrement value. Negative value will result in incrementation.
   */
  public decrementValue(modifier: number) {
    this._val = IPv4Math.decrementIPValue(this._val, modifier);
    return this;
  }

  /**
   * Get prefix value `[0-32]`
   */
  public get prefixInt() {
    return this._prefix;
  }

  /**
   * Get prefix in CIDR form `/[0-32]`
   */
  public get prefixCIDR() {
    return `/${this._prefix}`;
  }

  /**
   * Get 32-bit integer value of the IPv4 address
   */
  public get numericalValue() {
    return this._val;
  }

  /**
   * Get octet values as an array of 4 integers `[0-255]`
   */
  public get octets() {
    return IPv4Converter.valueToOctets(this._val);
  }

  /**
   * Get IPv4 String `x.x.x.x`
   */
  public get ip() {
    return this.octets.map((o) => o.toFixed(0)).join('.');
  }

  /**
   * Get IPv4 String with CIDR prefix `x.x.x.x/yy`
   */
  public get ipWithPrefix() {
    return `${this.ip}${this.prefixCIDR}`;
  }

  /**
   * Get octet values of a subnet mask as an array of 4 integers `[0-255]`
   */
  public get maskOctets() {
    return IPv4Converter.prefixToMaskOctets(this._prefix);
  }

  /**
   * Get IPv4 String of a subnet mask `x.x.x.x`
   */
  public get mask() {
    return IPv4Converter.octetsToIPString(this.maskOctets);
  }

  /**
   * Get 32-bit integer value of the subnet mask
   */
  public get maskNumerical() {
    return IPv4Converter.octetsToValue(this.maskOctets);
  }

  /**
   * Get octet values of a subnet address as an array of 4 integers `[0-255]`
   */
  public get subnetAddrOctets() {
    return IPv4Math.getSubnetAddressOctets(this._val, this._prefix);
  }

  /**
   * Get IPv4 String of a subnet address `x.x.x.x`
   */
  public get subnetAddr() {
    return IPv4Converter.octetsToIPString(this.subnetAddrOctets);
  }

  /**
   * Get 32-bit integer value of the subnet address
   */
  public get subnetAddrNumerical() {
    return IPv4Converter.octetsToValue(this.subnetAddrOctets);
  }

  /**
   * Get octet values of a broadcast address as an array of 4 integers `[0-255]`
   */
  public get broadcastAddrOctets() {
    return IPv4Math.getBroadcastAddressOctets(this._val, this._prefix);
  }

  /**
   * Get IPv4 String of a broadcast address `x.x.x.x`
   */
  public get broadcastAddr() {
    return IPv4Converter.octetsToIPString(this.subnetAddrOctets);
  }

  /**
   * Get 32-bit integer value of the broadcast address
   */
  public get broadcastAddrNumerical() {
    return IPv4Converter.octetsToValue(this.subnetAddrOctets);
  }

  /**
   * Check if stored address is itself a subnet address for stored prefix
   */
  public get isAddressSubnetAddress() {
    return this._val === this.subnetAddrNumerical;
  }

  /**
   * Check if stored address is itself a broadcast address for stored prefix
   */
  public get isAddressBroadcastAddress() {
    return this._val === this.broadcastAddrNumerical;
  }

  /**
   * Get number of addresses in subnet for stored prefix
   */
  public get subnetSize() {
    return IPv4Math.subnetSize(this._prefix);
  }

  /**
   * Check if stored address with prefix is fully included in `other` subnet
   * @param other Subnet to compare to
   */
  public belongsToSubnet(other: IPv4) {
    return IPv4Math.subnetABelongsToB(this._val, this._prefix, other.numericalValue, other.prefixInt);
  }

  /**
   * Check if stored address with prefix is overlapping with `other` subnet by any number of addresses
   * @param other Subnet to compare to
   */
  public overlapsWithSubnet(other: IPv4) {
    return IPv4Math.subnetAOverlapsWithB(this._val, this._prefix, other.numericalValue, other.prefixInt);
  }

  /**
   * Check if stored address with prefix belongs to IPv4 private address space
   */
  public get isPrivateSpace() {
    return PRIVATE_SPACES_V4.map((v) => IPv4Converter.stringToValueAndPrefix(v)).some((ps) =>
      IPv4Math.subnetABelongsToB(this._val, this._prefix, ps.value, ps.prefix)
    );
  }

  /**
   * Check if stored address with prefix belongs to IPv4 Win Link-Local address space
   */
  public get isLinkLocal() {
    const ll = IPv4Converter.stringToValueAndPrefix(LINK_LOCAL_V4);
    return IPv4Math.subnetABelongsToB(this._val, this._prefix, ll.value, ll.prefix);
  }

  /**
   * Check if stored address with prefix belongs to IPv4 Loopback address space
   */
  public get isLoopback() {
    const lo = IPv4Converter.stringToValueAndPrefix(LOOPBACK_V4);
    return IPv4Math.subnetABelongsToB(this._val, this._prefix, lo.value, lo.prefix);
  }

  /**
   * Create evenly split `subnets` from stored address with prefix
   * @param subnets Number of subnets
   * @returns Array of subnet addresses' values and new prefix for each subnet
   */
  public splitEvenly(subnets: number) {
    return IPv4Math.splitSubnetEvenly(this._val, this._prefix, subnets);
  }
}
