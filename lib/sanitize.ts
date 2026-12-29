// Cleans a blog post's HTML before it's shown. Pilot Light cleans it when it's saved too; this is the second lock.
// Only what its editor writes is let through.

import "server-only";
import sanitizeHtml from "sanitize-html";

export function sanitizePostHtml(dirty: string): string {
  return sanitizeHtml(dirty, {
    allowedTags: [
      "p", "br", "strong", "em", "u", "s", "code", "pre",
      "h2", "h3", "h4",
      "ul", "ol", "li",
      "blockquote", "hr",
      "a", "img",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt"],
      // How far in it is (Tab in the editor); globals.css draws it.
      p: ["data-indent"],
      h2: ["data-indent"],
      h3: ["data-indent"],
      h4: ["data-indent"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
      }),
    },
    disallowedTagsMode: "discard",
    nonTextTags: ["script", "style", "textarea", "option", "noscript"],
  });
}
