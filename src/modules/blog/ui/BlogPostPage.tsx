import Link from "next/link";

import type { BlogPostDetail, BlogRelatedPost } from "@/src/modules/blog/domain/post";
import { formatDate } from "@/src/shared/utils/format";

type BlogPostPageProps = {
  post: BlogPostDetail;
  relatedPosts: BlogRelatedPost[];
};

// Estilos do HTML que vem do editor (CKEditor), aplicados a partir do container.
const postContentClassName = [
  "font-(family-name:--font-lexend) text-lg sm:text-xl",
  // Texto corrido
  "[&_:is(p,ul,ol)]:font-light [&_:is(p,ul,ol)]:leading-8 sm:[&_:is(p,ul,ol)]:leading-9 [&_:is(p,ul,ol)]:text-zinc-200",
  "[&_p]:mt-0 [&_p]:mb-6",
  "[&_a]:text-gold-400 [&_a]:underline-offset-3 [&_a:hover]:overline",
  // Títulos
  "[&_:is(h2,h3,h4,h5,h6)]:font-(family-name:--font-google-sans-flex) [&_:is(h2,h3,h4,h5,h6)]:font-medium [&_:is(h2,h3,h4,h5,h6)]:text-zinc-100",
  "[&_h2]:mt-13 [&_h2]:mb-8 [&_h2]:text-2xl sm:[&_h2]:text-3xl md:[&_h2]:text-4xl",
  "[&_h3]:mt-13 [&_h3]:mb-8 [&_h3]:text-xl sm:[&_h3]:text-2xl md:[&_h3]:text-3xl",
  "[&_h4]:mt-12 [&_h4]:mb-5 [&_h4]:text-lg md:[&_h4]:text-2xl",
  "[&_h5]:text-base md:[&_h5]:text-xl",
  "[&_h6]:text-base md:[&_h6]:text-lg",
  "[&_:is(h2,h3,h4,h5,h6)]:leading-snug",
  // Listas
  "[&_:is(ul,ol)]:list-outside [&_:is(ul,ol)]:pl-6 [&_:is(ul,ol)]:mb-4 [&_li]:mb-1",
  "[&_ul]:list-disc [&_ul_ul]:list-[circle] [&_ul_ul_ul]:list-[square]",
  "[&_ol]:list-decimal [&_ol_ol]:list-[lower-alpha]",
  // Citação
  "[&_blockquote]:ml-0 [&_blockquote]:border-l-3 [&_blockquote]:border-gold-400 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-zinc-300",
  // Código
  "[&_pre]:mb-5 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:px-5 [&_pre]:py-4 [&_pre]:text-sm",
  "[&_code]:rounded-sm [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_pre_code]:bg-transparent [&_pre_code]:p-0",
  // Imagem e divisor
  "[&_img]:my-4 [&_img]:max-w-full [&_img]:rounded-lg",
  "[&_hr]:my-8 [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-zinc-700",
].join(" ");

export function BlogPostPage({ post, relatedPosts }: BlogPostPageProps) {
  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      <main className="mx-auto max-w-5xl px-4 sm:px-10 md:px-16 lg:px-6 pt-24 sm:pt-32 pb-16">
        <nav aria-label="Breadcrumb" className="mb-12 sm:mb-8">
          <ol className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/blog" className="transition-colors hover:text-white">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li className="truncate text-zinc-500" aria-current="page">
              {post.title}
            </li>
          </ol>
        </nav>

        <article>
          <div className="pb-12 lg:pb-16">
            {/* Header */}
            <header className="mb-6 sm:mb-10 space-y-3 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white">
                {post.title}
              </h1>
              {post.publishedAt ? (
                <time dateTime={post.publishedAt} className="mt-3 text-sm text-zinc-500">
                  Publicado em {formatDate(post.publishedAt)}
                </time>
              ) : null}
            </header>

            {/* Cover image */}
            {post.coverImageUrl ? (
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="aspect-2/1 w-full object-cover"
                />
              </div>
            ) : null}
          </div>

          {/* Content */}
          <div
            className={`max-w-3xl mx-auto ${postContentClassName}`}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {post.categories.length > 0 ? (
            <div className="mx-auto mt-8 flex max-w-3xl flex-wrap gap-2">
              {post.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/blog/categoria/${category.slug}`}
                  className="rounded-full border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          ) : null}

          {relatedPosts.length > 0 ? (
            <aside className="mx-auto mt-16 lg:mt-20 max-w-3xl">
              <ul className="space-y-3 mt-4 items-stretch">
                {relatedPosts.map((relatedPost) => (
                  <li key={relatedPost.id} className="h-full">
                    <Link
                      href={`/blog/${relatedPost.slug}`}
                      className="group flex flex-col gap-2 justify-between bg-zinc-950 hover:border-gold-700 border border-transparent rounded-lg px-5 sm:px-8 py-5 h-full transition-colors "
                    >
                      <h2 className="line-clamp-2 text-zinc-300 transition-colors group-hover:text-white">
                        {relatedPost.title}
                      </h2>

                      {relatedPost.publishedAt ? (
                        <time
                          dateTime={relatedPost.publishedAt}
                          className="block text-xs text-zinc-600"
                        >
                          {formatDate(relatedPost.publishedAt)}
                        </time>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </article>

        <footer className="flex items-center justify-center mt-10 pt-8 ">
          <Link href="/blog" className=" text-zinc-400 transition-colors hover:text-white!">
            Ver todos os posts
          </Link>
        </footer>
      </main>
    </div>
  );
}
