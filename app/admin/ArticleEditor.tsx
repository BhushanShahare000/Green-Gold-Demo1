import { useState } from 'react';
import { slugify, type Article } from '@/lib/content';
import { useAdmin } from './actions';
import { action, card, field, muted, title } from './ui';
import ProductImage from './ProductImage';

// Sections are plain text so staff can edit the existing articles without writing HTML.
export default function ArticleEditor({ article, close }: { article?: Article; close: () => void }) {
  const { change } = useAdmin();
  const [name, setName] = useState(article?.title ?? '');
  const [slug, setSlug] = useState(article?.slug);
  const [intro, setIntro] = useState(article?.intro ?? '');
  const [seoTitle, setSeoTitle] = useState(article?.seoTitle ?? '');
  const [description, setDescription] = useState(article?.seoDescription ?? '');
  const [image, setImage] = useState(article?.image ?? '/images/products/chandan-pouch.jpg');
  const [sections, setSections] = useState<Article['sections']>(article?.sections ?? [['', '']]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const url = slug ?? slugify(name);
  function updateSection(index: number, field: 0 | 1, text: string) {
    setSections((previous) =>
      previous.map((part, i) => (i !== index ? part : field === 0 ? [text, part[1]] : [part[0], text])),
    );
  }

  // Drafts may be incomplete. The server requires complete content for publication.
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const published = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'publish';
    if (
      article?.published &&
      !published &&
      !confirm('Save as a draft and remove this article from the store?')
    )
      return;
    setSaving(true);
    const saved = await change(
      '/api/admin/blog',
      article ? 'PUT' : 'POST',
      published ? 'Article published' : 'Draft saved',
      {
        id: article?.id,
        title: name,
        slug: url,
        category: data.get('topic'),
        alt: data.get('alt'),
        intro,
        image,
        sections,
        seoTitle,
        seoDescription: description,
        published,
      },
    );
    setSaving(false);
    if (saved) close();
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-3xl space-y-5">
      <section className={card + ' p-5 sm:p-7 space-y-4'}>
        <h2 className={title}>{article ? 'Edit article' : 'New article'}</h2>
        <label className="grid gap-2">
          Article title
          <input
            className={field}
            required
            value={name}
            maxLength={180}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label className="grid gap-2">
          Topic
          <input className={field} name="topic" defaultValue={article?.category} maxLength={80} />
        </label>
        <label className="grid gap-2">
          Introduction
          <textarea
            rows={3}
            className={field}
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            maxLength={1500}
          />
        </label>
        <ProductImage
          label="Cover image"
          image={image}
          onChange={setImage}
          uploadingImage={uploading}
          setUploadingImage={setUploading}
        />
        <label className="grid gap-2">
          Image alt text
          <input className={field} name="alt" defaultValue={article?.alt} maxLength={250} />
        </label>
      </section>
      <section className={card + ' p-5 sm:p-7 space-y-5'}>
        <h2 className={title}>Article content</h2>
        {sections.map(([heading, body], i) => (
          <fieldset key={i} className="grid gap-3">
            <label className="grid gap-2">
              Heading {i + 1}
              <input
                className={field}
                value={heading}
                maxLength={180}
                onChange={(e) => updateSection(i, 0, e.target.value)}
              />
            </label>
            <label className="grid gap-2">
              Section {i + 1} text
              <textarea
                rows={5}
                className={field}
                value={body}
                maxLength={12000}
                onChange={(e) => updateSection(i, 1, e.target.value)}
              />
            </label>
            {sections.length > 1 && (
              <button
                type="button"
                className="text-red-800 justify-self-end"
                onClick={() => setSections(sections.filter((_, index) => index !== i))}
              >
                Remove section
              </button>
            )}
          </fieldset>
        ))}
        <button
          type="button"
          className={field}
          disabled={sections.length >= 50}
          onClick={() => setSections([...sections, ['', '']])}
        >
          Add section
        </button>
      </section>
      <section className={card + ' p-5 sm:p-7 space-y-4'}>
        <h2 className={title}>Search appearance</h2>
        <label className="grid gap-2">
          URL slug
          <input
            className={field}
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            value={url}
            onChange={(e) => setSlug(e.target.value)}
            maxLength={120}
          />
        </label>
        {article?.published && url !== article.slug && (
          <p className="text-amber-900">Changing the slug will break existing links to this article.</p>
        )}
        <label className="grid gap-2">
          SEO title
          <input
            maxLength={150}
            className={field}
            placeholder={name}
            value={seoTitle}
            onChange={(e) => setSeoTitle(e.target.value)}
          />
        </label>
        <label className="grid gap-2">
          Meta description
          <textarea
            maxLength={350}
            className={field}
            placeholder={intro}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <div className="p-4 bg-[#faf8f2] rounded-xl">
          <p className={muted}>greengoldorganics.in/blog/{url}</p>
          <strong className="text-lg">{seoTitle || name}</strong>
          <p className="line-clamp-3">{description || intro}</p>
        </div>
      </section>
      <div className="flex flex-wrap gap-3 pb-5">
        <button type="submit" value="draft" disabled={saving || uploading} className={field}>
          Save draft
        </button>
        <button type="submit" value="publish" disabled={saving || uploading} className={action}>
          {article?.published ? 'Update article' : 'Publish article'}
        </button>
        <button type="button" className={field} onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}
