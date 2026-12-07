import Script from "next/script";
import { useRef } from "react";

declare global {
  interface Window {
    twttr?: { widgets: { load: (container: HTMLElement) => void } };
  }
}

export function XPost({ url, author, lang }: { url: string; author: string; lang?: "ja" }) {
  const container = useRef<HTMLDivElement>(null);

  return (
    <div ref={container}>
      <blockquote className="twitter-tweet" data-lang={lang}>
        <a href={url}>@{author}{lang === "ja" ? "さんのXの投稿" : "의 X 게시물"}</a>
      </blockquote>
      <Script
        src="https://platform.twitter.com/widgets.js"
        onReady={() => {
          if (container.current) window.twttr?.widgets.load(container.current);
        }}
      />
    </div>
  );
}
