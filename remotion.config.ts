/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// HP 3D di scene alur memakai transform perspective. Renderer GL SwiftShader dan satu tab
// render membuat setiap frame lengkap: dengan beberapa tab sekaligus, sebagian frame
// sempat tertangkap sebelum lapisan 3D selesai digambar (HP hitam, teks hilang).
Config.setChromiumOpenGlRenderer("swangle");
Config.setConcurrency(1);
