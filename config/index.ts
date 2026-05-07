import qa from "./qa";
import staging from "./staging";


// 1. Define proper type for config
interface EnvConfig {
  name: string;
  timeout: number;
  retries: number;
}

// 2. Restrict allowed env values
type EnvName = "qa" | "staging";

// 3. EnvMap with strong typing
const EnvMap: Record<EnvName, EnvConfig> = {
  qa,
  staging,
};


// 4. Get ENV safely
const envName = (process.env.ENV || "qa") as EnvName;

// 5. Fetch config
const config = EnvMap[envName];

if (!config) {
  throw new Error(`Invalid ENV: ${envName}`);
}

export default config;