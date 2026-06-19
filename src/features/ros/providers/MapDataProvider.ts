export interface MapDataProvider {
  getPointCloudPath(): Promise<string>;
}
