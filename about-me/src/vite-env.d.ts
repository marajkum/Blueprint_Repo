/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_LASTFM_USER: string;
    readonly VITE_LASTFM_KEY: string;
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }