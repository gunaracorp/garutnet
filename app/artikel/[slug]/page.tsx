import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, MessageCircle, Radar } from "lucide-react";
import Reveal from "@/components/Reveal";
import { POSTS, getPost, formatDate, type PostBlock } from "@/lib/posts";
import { waLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Artikel tidak ditemukan" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/artikel/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [post.cover],
      publishedTime: post.date,
    },
  };
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "h") {
    return <h2 className="mt-9 text-[20px] font-extrabold tracking-tight text-navy-900">{block.text}</h2>;
  }
  if (block.type === "li") {
    return (
      <li className="flex items-start gap-2.5 text-[15px] leading-relaxed text-navy-600">
        <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-fiber-500" />
        {block.text}
      </li>
    );
  }
  return <p className="mt-4 text-[15px] leading-relaxed text-navy-600">{block.text}</p>;
}

export default async function ArtikelDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    inLanguage: "id-ID",
    author: { "@type": "Organization", name: "GarutNet" },
    publisher: { "@type": "Organization", name: "GarutNet" },
    image: post.cover,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <Link
          href="/artikel"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-navy-500 transition hover:text-tech-600"
        >
          <ArrowLeft size={16} />
          Semua artikel
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="chip">{post.tag}</span>
          <span className="flex items-center gap-1 text-[13px] font-semibold text-navy-500">
            <Clock3 size={14} />
            {post.readMin} menit baca
          </span>
          <span className="text-[13px] font-semibold text-navy-500">· {formatDate(post.date)}</span>
        </div>

        <h1 className="mt-4 text-[28px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[36px]">
          {post.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-navy-600">{post.excerpt}</p>

        <div className="mt-7 overflow-hidden rounded-3xl border border-navy-100">
          <Image src={post.cover} alt={post.coverAlt} width={1200} height={630} className="h-auto w-full object-cover" />
        </div>

        <div className="mt-8">
          {post.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>

        {/* CTA in-article */}
        <Reveal className="mt-10">
          <div className="rounded-3xl bg-navy-950 p-7 text-center">
            <h2 className="text-[19px] font-extrabold text-white">Ingin mengecek alamat Anda?</h2>
            <p className="mx-auto mt-2 max-w-lg text-[13.5px] leading-relaxed text-slate-300">
              Tim GarutNet membantu pemeriksaan ketersediaan jaringan XL HOME dan rekomendasi paket untuk rumah atau
              usaha Anda di Kabupaten Garut.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                Cek Coverage
              </Link>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-[14px] font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle size={17} />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        {/* Related */}
        <div className="mt-12">
          <h2 className="text-[19px] font-extrabold text-navy-900">Artikel lainnya</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/artikel/${p.slug}`} className="card card-hover group flex flex-col p-5">
                <span className="chip w-fit">{p.tag}</span>
                <h3 className="mt-3 flex-1 text-[14.5px] font-extrabold leading-snug text-navy-900">{p.title}</h3>
                <span className="mt-3 flex items-center gap-1 text-[12.5px] font-extrabold text-tech-600">
                  Baca
                  <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
