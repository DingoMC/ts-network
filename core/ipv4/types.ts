export interface IValidateIPv4StringOptions {
  /**
   * When set to true, it also checks if prefix exists after `/` and is valid.
   */
  hasPrefix?: boolean;
}

export interface IGroupBySubnetsOptions {
  /**
   * Delimiter used, when returning range of IPs
   * @default ' - '
   */
  delimiter?: string;

  /**
   * String used when no IPs belong to subnet
   * @default '-'
   */
  onNoIPs?: string;
}
