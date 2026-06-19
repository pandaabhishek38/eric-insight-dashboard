import type { MapDataProvider } from "./MapDataProvider";

export class StaticPCDProvider implements MapDataProvider {
  async getPointCloudPath(): Promise<string> {
    return "/sample.pcd";
  }
}
