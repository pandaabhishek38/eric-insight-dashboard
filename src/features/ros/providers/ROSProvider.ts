import type { MapDataProvider } from "./MapDataProvider";

export class ROSProvider implements MapDataProvider {
  async getPointCloudPath(): Promise<string> {
    throw new Error("ROS provider not implemented");
  }
}
