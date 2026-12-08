import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceVpcConfiguration = {
  /**
   * A list of identifiers for subnets within your Amazon VPC. The subnets should be able to connect
   * to each other in the VPC, and they should have outgoing access to the Internet through a NAT
   * device.
   */
  subnetIds: string[];
  /**
   * A list of identifiers of security groups within your Amazon VPC. The security groups should
   * enable Amazon Kendra to connect to the data source.
   */
  securityGroupIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceVpcConfigurationSchema: Schema<DataSourceVpcConfiguration> =
  s.object<DataSourceVpcConfiguration>(
    {
      subnetIds: s.array(s.string()),
      securityGroupIds: s.array(s.string()),
      _keysMap: {
        subnetIds: "SubnetIds",
        securityGroupIds: "SecurityGroupIds",
      },
    },
    { additionalProperties: s.json() },
  );
