import React from "react";
import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Preview } from "@/lib/preview";
import { readCaseText, readImage, readPreviewImage, type WorkImage } from "@/lib/work";

// Text blocks take two thirds of the page width on wide screens, pictures take all of it.
const text = "lg:col-span-2";

function Doc({ children }: { children?: ReactNode }) {
  return <div className="grid gap-6 lg:grid-cols-3">{children}</div>;
}

function Heading({ level, children }: { level: number; children?: ReactNode }) {
  if (level <= 2) {
    return <h2 data-reveal="title" className={`font-display text-lead text-ink lg:text-heading mt-block ${text}`}>{children}</h2>;
  }
  return <h3 data-reveal="title" className={`font-display text-card-title text-ink mt-4 ${text}`}>{children}</h3>;
}

function Paragraph({ children }: { children?: ReactNode }) {
  return <p data-reveal="item" className={`font-body text-body text-ink ${text}`}>{children}</p>;
}

function List({ ordered, children }: { ordered?: boolean; children?: ReactNode }) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag className={`flex flex-col gap-2 pl-6 font-body text-body text-ink ${ordered ? "list-decimal" : "list-disc"} ${text}`}>
      {children}
    </ListTag>
  );
}

function Item({ children }: { children?: ReactNode }) {
  return <li data-reveal="item">{children}</li>;
}

function Quote({ children }: { children?: ReactNode }) {
  return <blockquote data-reveal="item" className={`border-l-2 border-accent pl-6 font-body text-body text-ink ${text}`}>{children}</blockquote>;
}

function Link({ href, children }: { href?: string; children?: ReactNode }) {
  return (
    <a
      href={href}
      className="text-accent underline outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
    >
      {children}
    </a>
  );
}

type CaseImageProps = { src: string; alt?: string; width?: number; height?: number; priority?: boolean };

/** A picture of any proportion: width and height come from the file, so nothing jumps or stretches. */
function CaseImage({ src, alt = "", width, height, priority = false }: CaseImageProps) {
  return (
    <figure
      data-intro={priority ? "photo" : undefined}
      data-reveal={priority ? undefined : "photo"}
      data-parallax=""
      className="lg:col-span-3">
      {width && height ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          // A picture from the preview route has a query in its address, so it is not optimized.
          unoptimized={src.startsWith("/api/preview/")}
          sizes="(min-width: 1296px) 1248px, calc(100vw - 48px)"
          className="h-auto w-full rounded-card"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-auto w-full rounded-card" />
      )}
    </figure>
  );
}

const config: Config = {
  nodes: {
    document: {
      ...Markdoc.nodes.document,
      transform: (node, cfg) => new Markdoc.Tag("Doc", {}, node.transformChildren(cfg)),
    },
    heading: {
      ...Markdoc.nodes.heading,
      transform: (node, cfg) => new Markdoc.Tag("Heading", { level: node.attributes.level }, node.transformChildren(cfg)),
    },
    paragraph: {
      ...Markdoc.nodes.paragraph,
      // A paragraph that holds only a picture becomes a full-width figure.
      transform(node, cfg) {
        const only = node.children.length === 1 && node.children[0].type === "inline" ? node.children[0] : null;
        const image = only && only.children.length === 1 && only.children[0].type === "image" ? only.children[0] : null;
        if (image) return new Markdoc.Tag("CaseImage", { ...image.attributes }, []);
        return new Markdoc.Tag("Paragraph", {}, node.transformChildren(cfg));
      },
    },
    list: {
      ...Markdoc.nodes.list,
      transform: (node, cfg) => new Markdoc.Tag("List", { ordered: Boolean(node.attributes.ordered) }, node.transformChildren(cfg)),
    },
    item: {
      ...Markdoc.nodes.item,
      transform: (node, cfg) => new Markdoc.Tag("Item", {}, node.transformChildren(cfg)),
    },
    blockquote: {
      ...Markdoc.nodes.blockquote,
      transform: (node, cfg) => new Markdoc.Tag("Quote", {}, node.transformChildren(cfg)),
    },
    link: {
      ...Markdoc.nodes.link,
      transform: (node, cfg) => new Markdoc.Tag("Link", { href: node.attributes.href }, node.transformChildren(cfg)),
    },
  },
};

const components = { Doc, Heading, Paragraph, List, Item, Quote, Link, CaseImage };

/** Finds every picture in the text and adds its real size and address from `resolve`. */
async function addImageSizes(root: Node, resolve: (src: string) => Promise<WorkImage | null>) {
  const images = [...root.walk()].filter((n) => n.type === "image");
  if (images[0]) images[0].attributes.priority = true; // the first picture is on the first screen
  await Promise.all(
    images.map(async (node) => {
      const file = await resolve(String(node.attributes.src ?? ""));
      if (file) {
        node.attributes.src = file.src;
        node.attributes.width = file.width;
        node.attributes.height = file.height;
      }
    }),
  );
}

async function render(node: Node, resolve: (src: string) => Promise<WorkImage | null>) {
  await addImageSizes(node, resolve);
  const tree = Markdoc.transform(node, config);
  return <>{Markdoc.renderers.react(tree, React, { components })}</>;
}

/**
 * Text of a case from the Keystatic editor. Text and pictures keep the order they have in the editor.
 * Only a published case, from the site's cache.
 */
export async function CaseBody({ slug }: { slug: string }) {
  "use cache";
  cacheLife("minutes");
  const node = await readCaseText(slug);
  if (!node) return null;
  return render(node, readImage);
}

/** The same text for preview mode: the newest saved version, not cached. */
export async function PreviewCaseBody({ node, preview }: { node: Node; preview: Preview }) {
  return render(node, (src) => readPreviewImage(src, preview));
}
