import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface LatestReleaseInfo {
  version: string;
  downloadUrl: string;
  fileSizeLabel: string;
}

interface GitHubReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubReleaseAsset[];
}

export function useLatestRelease(): LatestReleaseInfo {
  const [release, setRelease] = useState<LatestReleaseInfo>({
    version: siteConfig.fallbackVersion,
    downloadUrl: siteConfig.fallbackDownloadUrl,
    fileSizeLabel: '5.6 MB',
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function fetchLatest() {
      try {
        const res = await fetch(
          `https://api.github.com/repos/${siteConfig.githubRepo}/releases/latest`,
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        );
        if (!res.ok) return;
        const data = (await res.json()) as GitHubReleaseResponse;
        const rawTag = data.tag_name?.replace(/^v/, '').trim();
        const asset =
          data.assets?.find((a) => /\.(dmg|zip|pkg)$/i.test(a.name)) || data.assets?.[0];

        if (!cancelled && asset?.browser_download_url) {
          const sizeMb = asset.size ? `${(asset.size / (1024 * 1024)).toFixed(1)} MB` : '5.6 MB';
          setRelease({
            version: rawTag || siteConfig.fallbackVersion,
            downloadUrl: asset.browser_download_url,
            fileSizeLabel: sizeMb,
          });
        }
      } catch {
        // Keep fallback direct URL if GitHub API is unreachable or rate-limited
      }
    }

    fetchLatest();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return release;
}
