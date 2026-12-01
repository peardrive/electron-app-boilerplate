declare module 'pearkit/vite' {
  import type { PluginOption } from 'vite';

  export interface PearkitViteOptions {
    react?: boolean | Record<string, unknown>;
    reactNativeWeb?: boolean;
  }

  export function pearkit(options?: PearkitViteOptions): PluginOption[];
  export function cssInteropDoctorFix(): PluginOption;
}
