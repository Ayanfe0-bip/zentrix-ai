"use client";

import { useState, type ReactNode } from "react";
import katex from "katex";
import ZentrixLogo from "@/components/zentrix-logo";
import MessageSources from "@/components/chat/message-sources";
import StoredGeneratedImage from "@/components/chat/stored-generated-image";

export interface ChatMessageData {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
  image?: {
    id: string;
    prompt: string;
    mediaType: string;
  };
    attachments?: string[];
  agentProgress?: string[];
}


interface ChatMessageProps {
  message: ChatMessageData;
}

function extractSources(content: string) {
  const sources: { title: string; url: string }[] = [];

  const lines = content.split("\n");

  for (const line of lines) {
    const start = line.indexOf("[");
    const middle = line.indexOf("](", start);
    const end = line.indexOf(")", middle);

    if (start === -1 || middle === -1 || end === -1) {
      continue;
    }

    const title = line.slice(start + 1, middle);
    const url = line.slice(middle + 2, end);

    if (
      title &&
      (url.startsWith("https://") || url.startsWith("http://"))
    ) {
      sources.push({ title, url });
    }
  }

  return Array.from(
    new Map(sources.map((source) => [source.url, source])).values()
  );
}

function renderInline(text: string): ReactNode[] {
  const normalized = text.replace(/\\\$/g, "$");

  const mathPattern =
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+?\$)/g;

  const parts = normalized.split(mathPattern);

  return parts.flatMap((part, partIndex) => {
    const isDisplay =
      (part.startsWith("$$") && part.endsWith("$$")) ||
      (part.startsWith("\\[") && part.endsWith("\\]"));

    const isMath =
      isDisplay ||
      (part.startsWith("\\(") && part.endsWith("\\)")) ||
      (part.startsWith("$") && part.endsWith("$"));

    if (isMath) {
      let expression = part;

      if (part.startsWith("$$")) {
        expression = part.slice(2, -2);
      } else if (
        part.startsWith("\\[") ||
        part.startsWith("\\(")
      ) {
        expression = part.slice(2, -2);
      } else {
        expression = part.slice(1, -1);
      }

      try {
        const html = katex.renderToString(expression.trim(), {
          displayMode: isDisplay,
          throwOnError: false,
          strict: "ignore",
          trust: false,
          output: "htmlAndMathml",
        });

        return [
          <span
            key={`math-${partIndex}`}
            className={
              isDisplay
                ? "my-3 block max-w-full overflow-x-auto py-2"
                : "inline-block align-middle"
            }
            dangerouslySetInnerHTML={{ __html: html }}
          />,
        ];
      } catch {
        return [
          <span key={`math-${partIndex}`}>
            {expression}
          </span>,
        ];
      }
    }

    const markdownPattern =
  /(\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*\*\*[^*\n]+?\*\*\*|___[^_\n]+?___|\*\*[^*\n]+?\*\*|__[^_\n]+__|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_)/g;

    const segments = part.split(markdownPattern);

    return segments.map((segment, segmentIndex) => {
            if (typeof segment !== "string") {
        return null;
            }
      const key = `${partIndex}-${segmentIndex}`;
     const linkMatch =
  typeof segment === "string"
    ? segment.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/)
    : null;

if (linkMatch) {
  return (
    <a
      key={key}
      href={linkMatch[2]}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-violet-400 underline decoration-violet-400/40 underline-offset-4 transition hover:text-cyan-400"
    >
      {linkMatch[1]}
    </a>
  );
}
      if (
        (segment.startsWith("***") && segment.endsWith("***")) ||
        (segment.startsWith("___") && segment.endsWith("___"))
      ) {
        return (
          <strong key={key} className="font-semibold text-[var(--foreground)]">
            <em>{segment.slice(3, -3)}</em>
          </strong>
        );
      }

      if (
        (segment.startsWith("**") && segment.endsWith("**")) ||
        (segment.startsWith("__") && segment.endsWith("__"))
      ) {
        return (
          <strong key={key} className="font-semibold text-[var(--foreground)]">
            {segment.slice(2, -2)}
          </strong>
        );
      }

      if (segment.startsWith("`") && segment.endsWith("`")) {
        return (
          <code
            key={key}
            className="rounded-md bg-[var(--surface-light)] px-1.5 py-0.5 font-mono text-[var(--secondary)]"
          >
            {segment.slice(1, -1)}
          </code>
        );
      }

      if (
        (segment.startsWith("*") && segment.endsWith("*")) ||
        (segment.startsWith("_") && segment.endsWith("_"))
      ) {
        return <em key={key}>{segment.slice(1, -1)}</em>;
      }

      return <span key={key}>{segment}</span>;
    });
  });
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");

  const elements: ReactNode[] = [];

  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      index++;
      continue;
    }

    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || "Code";
      const codeLines: string[] = [];

      index++;

      while (
        index < lines.length &&
        !lines[index].trim().startsWith("```")
      ) {
        codeLines.push(lines[index]);
        index++;
      }

      if (index < lines.length) {
        index++;
      }

      const code = codeLines.join("\n");
            if (language.toLowerCase() === "places-json") {
        try {
          const parsed = JSON.parse(code) as {
            places?: Array<{
              name?: string;
              category?: string;
              address?: string;
              latitude?: number;
              longitude?: number;
              mapUrl?: string;
            }>;
            attribution?: string;
          };

          const places = Array.isArray(parsed.places)
            ? parsed.places.filter(
                (place) =>
                  place &&
                  typeof place.name === "string" &&
                  typeof place.address === "string" &&
                  typeof place.category === "string" &&
                  typeof place.latitude === "number" &&
                  Number.isFinite(place.latitude) &&
                  typeof place.longitude === "number" &&
                  Number.isFinite(place.longitude)
              )
            : [];

          if (places.length > 0) {
            elements.push(
              <div
                key={`places-${index}`}
                className="my-5 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    Places found
                  </span>
                  <span className="rounded-full bg-[var(--surface)] px-2 py-1 text-xs text-[var(--muted)]">
                    {places.length} results
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {places.map((place, placeIndex) => {
                    let mapUrl = "";

                    try {
                      const candidate = new URL(place.mapUrl || "");

                      if (
                        candidate.protocol === "https:" &&
                        candidate.hostname === "www.openstreetmap.org"
                      ) {
                        mapUrl = candidate.toString();
                      }
                    } catch {
                      mapUrl = "";
                    }

                    const directionsUrl =
                      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        `${place.latitude},${place.longitude}`
                      )}`;

                    return (
                      <div
                        key={`${place.name}-${placeIndex}`}
                        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                      >
                        <div className="p-4">
                          <div className="mb-2 flex items-start justify-between gap-3">
                            <h3 className="text-base font-semibold text-[var(--foreground)]">
                              {place.name}
                            </h3>

                            <span className="shrink-0 rounded-full bg-[var(--background)] px-2.5 py-1 text-[10px] text-[var(--muted)]">
                              {place.category}
                            </span>
                          </div>

                          <p className="text-sm leading-6 text-[var(--muted)]">
                            {place.address}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-3">
                            {mapUrl && (
                              <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-[var(--background)] px-3 py-2 text-xs font-medium text-[var(--foreground)] hover:opacity-80"
                              >
                                View on map
                              </a>
                            )}

                            <a
                              href={directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white hover:opacity-90"
                            >
                              Get directions
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="text-[10px] text-[var(--muted)]">
                  {parsed.attribution || "© OpenStreetMap contributors"}
                </p>
              </div>
            );

            continue;
          }
        } catch (error) {
          console.error("Invalid place search response:", error);
        }
            }
      elements.push(
        <div
          key={`code-${index}`}
          className="my-5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
        >
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <span className="text-xs text-[var(--muted)]">
              {language}
            </span>

            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(code)}
              className="text-xs text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              Copy code
            </button>
          </div>

          <pre className="overflow-x-auto p-4 text-xs leading-6 text-[var(--foreground)] sm:text-sm">
            <code>{code}</code>
          </pre>
        </div>
      );

      continue;
    }
    const imageMatch = line.match(/^!\[([^\]]*)\]\((https?:\/\/[^)]+)\)$/);

    if (imageMatch) {
            elements.push(
        <figure
          key={`image-${index}`}
          className="my-5 w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
        >
          <a
            href={imageMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <img
              src={imageMatch[2]}
              alt={imageMatch[1] || "Web search image"}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="max-h-[440px] w-full bg-black/5 object-contain"
            />
          </a>

          {imageMatch[1] && (
            <figcaption className="border-t border-[var(--border)] px-4 py-3 text-xs leading-5 text-[var(--muted)]">
              {imageMatch[1]}
            </figcaption>
          )}
        </figure>
      );

      index++;
      continue;
  }
        if (/^(?:\*{3,}|-{3,}|_{3,})$/.test(line)) {
      elements.push(
        <hr
          key={`rule-${index}`}
          className="my-5 border-0 border-t border-[var(--border)]"
        />
      );
      index++;
      continue;
        }
    if (line.startsWith("#")) {
      const headingText = line.replace(/^#+\s*/, "");
      const level = line.match(/^#+/)?.[0].length || 1;

      const HeadingTag = (
        level === 1 ? "h1" :
        level === 2 ? "h2" :
        level === 3 ? "h3" : "h4"
      ) as "h1" | "h2" | "h3" | "h4";

      elements.push(
        <HeadingTag
          key={`heading-${index}`}
          className={`my-5 font-bold tracking-tight text-[var(--foreground)] ${
  level === 1
    ? "text-2xl sm:text-3xl"
    : level === 2
      ? "text-xl sm:text-2xl"
      : level === 3
        ? "text-lg sm:text-xl"
        : "text-base sm:text-lg"
}`}
        >
          {renderInline(headingText)}
        </HeadingTag>
      );

      index++;
      continue;
    }
         const isTableRow = (value: string) => {
      const trimmed = value.trim();
      return trimmed.startsWith("|") && trimmed.endsWith("|");
    };

    if (
      isTableRow(line) &&
      index + 1 < lines.length &&
      /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(
        lines[index + 1].trim()
      )
    ) {
      const parseCells = (value: string) =>
        value
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());

      const headers = parseCells(line);

      index += 2;

      const rows: string[][] = [];

      while (index < lines.length && isTableRow(lines[index].trim())) {
        rows.push(parseCells(lines[index]));
        index++;
      }

      elements.push(
        <div
          key={`table-${index}`}
          className="my-5 w-full overflow-x-auto rounded-xl border border-[var(--border)]"
        >
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead className="bg-[var(--surface)]">
              <tr>
                {headers.map((header, cellIndex) => (
                  <th
                    key={cellIndex}
                    className="border-b border-[var(--border)] px-4 py-3 font-semibold text-[var(--foreground)]"
                  >
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-[var(--border)] last:border-0"
                >
                  {headers.map((_, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 align-top text-[var(--foreground)]"
                    >
                      {renderInline(row[cellIndex] || "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

      continue;
    }
    if (line.startsWith(">")) {
      const quote = line.replace(/^>\s*/, "");

      elements.push(
        <blockquote
          key={`quote-${index}`}
          className="my-4 border-l-2 border-violet-400 bg-violet-500/[0.06] py-3 pl-4 text-[var(--foreground)]"
        >
          {renderInline(quote)}
        </blockquote>
      );

      index++;
      continue;
    }

    if (
      line.startsWith("- ") ||
      line.startsWith("* ") ||
      line.startsWith("+ ")
    ) {
      const items: string[] = [];

      while (index < lines.length) {
        const item = lines[index].trim();

        if (
          !item.startsWith("- ") &&
          !item.startsWith("* ") &&
          !item.startsWith("+ ")
        ) {
          break;
        }

        items.push(item.slice(2));
        index++;
      }

      elements.push(
        <ul
          key={`list-${index}`}
          className="my-3 list-disc space-y-2 pl-6 marker:text-violet-400"
        >
          {items.map((item, itemIndex) => (
            <li key={itemIndex} className="pl-1 text-[var(--foreground)]">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );

      continue;
    }
       if (/^\d+[.)]\s+/.test(line)) {
      const items: string[] = [];

      while (
        index < lines.length &&
        /^\d+[.)]\s+/.test(lines[index].trim())
      ) {
        items.push(
          lines[index].trim().replace(/^\d+[.)]\s+/, "")
        );
        index++;
      }

      elements.push(
        <ol
          key={`ordered-list-${index}`}
          className="my-3 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-violet-400"
        >
          {items.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="pl-1 text-[var(--foreground)]"
            >
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );

      continue;
       }
    const paragraph: string[] = [line];
    index++;

    while (
  index < lines.length &&
  lines[index].trim() &&
  !lines[index].trim().startsWith("#") &&
  !lines[index].trim().startsWith("```") &&
  !lines[index].trim().startsWith("- ") &&
  !lines[index].trim().startsWith("* ") &&
  !lines[index].trim().startsWith("+ ") &&
  !/^\d+[.)]\s+/.test(lines[index].trim()) &&
  !lines[index].trim().startsWith(">") &&
  !lines[index].trim().startsWith("|")
  ) {
      paragraph.push(lines[index].trim());
      index++;
    }

    elements.push(
      <p
        key={`paragraph-${index}`}
        className="my-3 leading-7 text-[var(--foreground)]"
      >
        {paragraph.map((part, partIndex) => (
          <span key={partIndex}>
            {partIndex > 0 && " "}
            {renderInline(part)}
          </span>
        ))}
      </p>
    );
  }

  return <div className="w-full">{elements}</div>;
}

export default function ChatMessage({
  message,
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false);

  const isUser = message.role === "user";

  const sources = isUser
    ? []
    : extractSources(message.content);

  async function copyMessage() {
  try {
    const plainText = message.content
      // Remove code block markers
      .replace(/```[a-zA-Z]*\n?/g, "")

      // Remove Markdown headings
      .replace(/^#{1,6}\s+/gm, "")

            // Remove combined bold and italic formatting
      .replace(/\*\*\*([\s\S]*?)\*\*\*/g, "$1")
      .replace(/___([\s\S]*?)___/g, "$1")

      // Remove bold formatting
      .replace(/\*\*([\s\S]*?)\*\*/g, "$1")

      // Remove italic formatting
      .replace(/\*([^*\n]+)\*/g, "$1")

      // Remove inline code formatting
      .replace(/`([^`]+)`/g, "$1")

      // Convert LaTeX fractions into readable fractions
      .replace(
        /\\(?:dfrac|tfrac|frac)\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,
        "$1/$2"
      )

      // Convert common mathematical symbols
      .replace(/\\times/g, "×")
      .replace(/\\div/g, "÷")
      .replace(/\\cdot/g, "·")
      .replace(/\\pm/g, "±")
      .replace(/\\leq/g, "≤")
      .replace(/\\geq/g, "≥")
      .replace(/\\neq/g, "≠")
      .replace(/\\pi/g, "π")

      // Remove LaTeX delimiters
      .replace(/\\\(|\\\)|\\\[|\\\]|\$\$/g, "")
      .replace(/\$([^$\n]+)\$/g, "$1")

      // Clean remaining LaTeX braces
      .replace(/[{}]/g, "")

      // Remove unnecessary Markdown symbols
      .replace(/^\s*>\s?/gm, "")

      // Preserve readable spacing
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    await navigator.clipboard.writeText(plainText);

    setCopied(true);

    window.setTimeout(() => setCopied(false), 1800);
  } catch {
    setCopied(false);
  }
  }

  return (
    <article
      className={`group flex w-full gap-3 py-5 sm:gap-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-violet-400/20 bg-violet-500/10">
          <ZentrixLogo size="small" showName={false} />
        </div>
      )}

      <div
        className={`flex min-w-0 flex-col ${
          isUser
            ? "max-w-[88%] items-end sm:max-w-[80%]"
            : "max-w-[95%] flex-1 items-start"
        }`}
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="text-xs font-semibold text-[var(--foreground)]">
            {isUser ? "You" : "ZENTRIX"}
          </span>

          {message.timestamp && (
            <span className="text-[10px] text-[var(--muted)]">
              {message.timestamp}
            </span>
          )}
        </div>

        <div
          className={`w-full text-sm leading-7 sm:text-[15px] ${
  isUser && message.attachments?.length
    ? "text-white"
    : isUser
      ? "rounded-2xl rounded-tr-sm border border-violet-400/20 bg-violet-500/15 px-4 py-3 text-white"
      : "text-slate-200"
}`}
        >
          {isUser ? (
  <div className="space-y-3">
    {message.attachments && message.attachments.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {message.attachments.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Uploaded image ${index + 1}`}
            className="max-h-72 max-w-full rounded-xl object-contain"
          />
        ))}
      </div>
    )}

    {message.content && (
      <div className="whitespace-pre-wrap break-words">
        {message.content}
      </div>
    )}
  </div>
) : (
            <>
  {message.agentProgress && message.agentProgress.length > 0 && (
    <div className="mb-4 space-y-2 rounded-xl border border-violet-400/15 bg-violet-500/[0.05] p-3">
      <div className="text-xs font-semibold text-[var(--primary)]">
        ZENTRIX is working
      </div>

      {message.agentProgress.map((step, index) => (
        <div
          key={index}
          className="flex items-start gap-2 text-xs text-[var(--muted)]"
        >
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          <span>{step}</span>
        </div>
      ))}
    </div>
  )}

  <MarkdownContent content={message.content} />

              {message.image && (
                <StoredGeneratedImage
                  imageId={message.image.id}
                  prompt={message.image.prompt}
                  mediaType={message.image.mediaType}
                />
              )}

              <MessageSources sources={sources} />
            </>
          )}
        </div>

        {!isUser && (
          <div className="mt-3 flex items-center gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
            <button
              type="button"
              onClick={copyMessage}
              className="rounded-lg px-2 py-1 text-[11px] text-[var(--muted)] transition hover:bg-[var(--surface-light)] hover:text-[var(--foreground)]"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        )}
      </div>

      {isUser && (
        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-xs font-bold text-white">
          U
        </div>
      )}
    </article>
  );
}
