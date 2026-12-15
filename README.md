# Crystal Wang: portfolio

Source for [crystalw0810.github.io](https://crystalw0810.github.io), a Jekyll site (built from the [Academic Pages](https://github.com/academicpages/academicpages.github.io) template) hosted on GitHub Pages.

## Edit content

- **Home page text:** `_pages/about.md`
- **Projects (home cards and Portfolio page):** one file per project in `_portfolio/`. The front matter controls the card: `short_title`, `summary`, `order`, `tags`, and `code` (link to the repository).
- **CV:** `_pages/cv.md`
- **Publications:** `_publications/`
- **Name, bio, links, site description:** `_config.yml`
- **Header links:** `_data/navigation.yml`
- **Colors and layout of the home page and cards:** `_sass/_home.scss`

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## License

Template code is MIT-licensed, see [LICENSE](LICENSE).
