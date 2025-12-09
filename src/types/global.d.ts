declare module "*.css";

declare global {
  interface Window {
    YT: {
      Player: new (elementId: string, options: any) => YT.Player;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
  }

  namespace YT {
    interface Player {
      destroy(): void;
      getDuration(): number;
      getCurrentTime(): number;
      playVideo(): void;
      pauseVideo(): void;
      loadVideoById(videoId: string): void;
    }
  }
}

export {};
