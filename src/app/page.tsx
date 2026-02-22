"use client";

import { useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("My App - Build Amazing Things");
  const [description, setDescription] = useState("The best tool for developers to build, ship, and scale their projects faster.");
  const [url, setUrl] = useState("https://myapp.com");
  const [image, setImage] = useState("https://myapp.com/og.png");
  const [siteName, setSiteName] = useState("My App");
  const [twitterHandle, setTwitterHandle] = useState("@myapp");
  const [type, setType] = useState("website");
  const [robots, setRobots] = useState("index, follow");
  const [canonical, setCanonical] = useState("");
  const [themeColor, setThemeColor] = useState("#3b82f6");
  const [copied, setCopied] = useState(false);

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    robots !== "index, follow" ? `<meta name="robots" content="${robots}" />` : "",
    canonical ? `<link rel="canonical" href="${canonical}" />` : "",
    `<meta name="theme-color" content="${themeColor}" />`,
    "",
    "<!-- Open Graph -->",
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="${type}" />`,
    url ? `<meta property="og:url" content="${url}" />` : "",
    image ? `<meta property="og:image" content="${image}" />` : "",
    siteName ? `<meta property="og:site_name" content="${siteName}" />` : "",
    "",
    "<!-- Twitter -->",
    `<meta name="twitter:card" content="summary_large_image" />`,
    twitterHandle ? `<meta name="twitter:site" content="${twitterHandle}" />` : "",
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    image ? `<meta name="twitter:image" content="${image}" />` : "",
  ].filter(Boolean).join("\n");

  const copy = () => { navigator.clipboard.writeText(tags); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Meta Tag Generator</h1>

        <div className="grid grid-cols-2 gap-6">
          {/* Form */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">Basic</h2>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title"
                className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <div className="text-right text-xs text-gray-400">{title.length}/60</div>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Description"
                className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <div className="text-right text-xs text-gray-400">{description.length}/160</div>
              <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="OG Image URL" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">Social</h2>
              <input type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Site name" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <input type="text" value={twitterHandle} onChange={(e) => setTwitterHandle(e.target.value)} placeholder="Twitter handle" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full rounded border px-3 py-2 dark:bg-gray-800">
                <option value="website">Website</option>
                <option value="article">Article</option>
                <option value="product">Product</option>
              </select>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-3">
              <h2 className="font-semibold">SEO</h2>
              <select value={robots} onChange={(e) => setRobots(e.target.value)} className="w-full rounded border px-3 py-2 dark:bg-gray-800">
                <option value="index, follow">index, follow</option>
                <option value="noindex, nofollow">noindex, nofollow</option>
                <option value="index, nofollow">index, nofollow</option>
                <option value="noindex, follow">noindex, follow</option>
              </select>
              <input type="url" value={canonical} onChange={(e) => setCanonical(e.target.value)} placeholder="Canonical URL (optional)" className="w-full rounded border px-3 py-2 dark:bg-gray-800" />
              <div className="flex items-center gap-2">
                <input type="color" value={themeColor} onChange={(e) => setThemeColor(e.target.value)} className="w-8 h-8 rounded" />
                <span className="text-sm">Theme color</span>
              </div>
            </div>
          </div>

          {/* Preview + Code */}
          <div className="space-y-4">
            {/* Google preview */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
              <h2 className="font-semibold mb-3">Google Preview</h2>
              <div className="space-y-1">
                <p className="text-sm text-green-700 dark:text-green-400">{url}</p>
                <p className="text-blue-600 text-lg hover:underline cursor-pointer">{title}</p>
                <p className="text-sm text-gray-500">{description.slice(0, 160)}</p>
              </div>
            </div>

            {/* Social preview */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
              <h2 className="font-semibold p-4 pb-2">Social Preview</h2>
              {image && <div className="h-40 bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-sm text-gray-400">
                <img src={image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>}
              <div className="p-4 pt-2">
                <p className="text-xs text-gray-400 uppercase">{siteName}</p>
                <p className="font-bold">{title}</p>
                <p className="text-sm text-gray-500">{description.slice(0, 100)}</p>
              </div>
            </div>

            {/* Code */}
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">HTML</span>
                <button onClick={copy} className={`text-xs px-3 py-1 rounded ${copied ? "bg-green-600 text-white" : "bg-white/10 text-white"}`}>
                  {copied ? "✓ Copied" : "Copy"}
                </button>
              </div>
              <pre className="text-xs font-mono text-green-400 overflow-auto max-h-64 whitespace-pre-wrap">{tags}</pre>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
