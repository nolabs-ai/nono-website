# Blog cover images

## Generation prompt

Replace `<post title>` with the article title and paste the prompt into an
image generator. For more control, add a sentence describing the scene.
If the tool accepts reference images, attach [the coastal relay](../../illustrations/relay.webp)
or [the coastal railway](../../illustrations/coastal-rail.webp) as a style guide.

```text
Create one full-bleed 16:9 landscape illustration for a blog post titled
“<post title>”. Use the title only to choose the subject. Keep all words
out of the artwork.

Turn the article’s central idea into one simple scene on a distant planet.
Choose a landscape and a single focal point that suggest the idea visually.
Give the subject a clear silhouette that reads at 340 pixels wide. Keep it
within the central 80% of the frame. Leave plenty of open sky and let
distant landforms fade into haze.

Draw a serene, optimistic pastel sci-fi vista in the style of an early 1980s
French bande dessinée. Use fine, crisp, hand-inked contours, large flat
cel-shaded shapes, a softly airbrushed sky and delicate printed paper grain.
Use indigo shadows, dusty periwinkle and pale lilac with luminous apricot
and blush highlights. Give any machinery warm ivory enamel, a vermilion
orange stripe and dark navy glass.

No lettering, numbers, logos, diagrams, UI, borders or watermarks.
Avoid clutter, photorealism and 3D rendering.
```

For example, [the article on auditing](secure-agent-audit.webp) shows a trail of
robot footprints across a dune. [The article on identity](agent-identity-not-key.webp)
shows a robot standing in the light of a scanner.

## Add the cover to a post

1. Save the image at 1200 × 675 pixels as `public/blog/images/<slug>.webp`.
   Use the MDX filename without `.mdx` for the slug.
2. Set the post’s `image` field in `content/blog/<slug>.mdx`, for example
   `image: /blog/images/secure-agent-audit.webp`.
3. Preview `/blog` on desktop and mobile. The blog index, article headers and related posts
   display the image at 16:9.

The same image is used for social sharing. Posts without an image use the
generated Open Graph fallback for sharing.
