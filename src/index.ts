import { Container } from "@cloudflare/containers";

interface Env {
  BACKEND: DurableObjectNamespace;
  TMDB_API_KEY: string;
  ADMIN_PASSWORD: string;
}

export class Backend extends Container<Env> {
  defaultPort = 8787;
  requiredPorts = [8787];
  pingEndpoint = "/api/health";

  get envVars() {
    return {
      TMDB_API_KEY: this.env.TMDB_API_KEY,
      ADMIN_PASSWORD: this.env.ADMIN_PASSWORD,
      BIND_HOST: "0.0.0.0",
    };
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const container = env.BACKEND.get(env.BACKEND.idFromName("api"));
    return container.fetch(request);
  },
};
