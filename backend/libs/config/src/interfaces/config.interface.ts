export interface IJwtConfig {
  accessTokenSecret: string;
  accessTokenExpiresIn: string;
  refreshTokenSecret: string;
  refreshTokenExpiresIn: string;
}

export interface IDatabaseConfig {
  uri: string;
}

export interface IMicroserviceConfig {
  host: string;
  port: number;
}

export interface IAppConfig {
  port: number;
  nodeEnv: string;
}
