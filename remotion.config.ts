// remotion.config.ts
// Root-level Remotion configuration (cross-platform: cloud Linux + local Windows)
import os from "node:os";
import path from "node:path";
import { Config } from "@remotion/cli/config";

Config.setPublicDir(path.resolve(process.cwd(), "public"));
if (process.platform === "win32") {
  Config.setChromiumOpenGlRenderer("angle");
}

const totalRamGb = os.totalmem() / 1024 ** 3;
Config.setOffthreadVideoCacheSizeInBytes(1024 * 1024 * 1024); // 1GB dedicated OffthreadVideo cache
Config.setConcurrency(totalRamGb <= 10 ? 2 : 4); // Memory-safe on 8GB laptops, faster in cloud
Config.setPixelFormat("yuv420p"); // Broadcast BT.709 standard
