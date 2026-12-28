require 'bibtex'
require 'latex/decode'

# Joins assets/ref.bib with _data/papers.yml into one list of papers that every page
# and front end uses, so layouts never have to parse BibTeX or LaTeX themselves.
#
# site.data.publications: every paper, newest first (ties broken by title). Fields:
#   key          BibTeX key; /papers/#<key> links to the paper
#   title, abstract, authors (list of names)
#   equal        the first N authors contributed equally (nil if not set)
#   year, month, day   integers (month and day may be nil)
#   kind         Preprint, Conference, Journal or Dissertation
#   venue_full   "IEEE Transactions on Information Theory, 72(5)", "arXiv:2605.30330"
#   venue_short  "CVPR", "arXiv"; `venue` in papers.yml overrides it
#   paper_url    DOI link, else the bib url
#   project, code      links from papers.yml (nil if there is none)
#   bibtex       the entry's BibTeX, without its abstract
#   themes, featured, short, summary   from papers.yml
#
# Each theme in site.data.research.themes also gets:
#   shown   papers for the theme's card, newest first: those marked `featured`, then
#           recent ones (published before preprints), up to `selection.max_per_theme`
#   count   how many papers are tagged with the theme
#
# Titles, authors, etc. are plain text, so templates should `escape` them.
module Papers
  KINDS = {
    article: 'Journal', inproceedings: 'Conference', phdthesis: 'Dissertation', misc: 'Preprint'
  }.freeze

  # Short venue labels, so ref.bib (synced from Zotero) can keep the full names.
  VENUES = [
    [/\(([A-Z][A-Za-z0-9]+)(?: \d{4})?\)/, nil], # acronym in parentheses: "(CVPR)", "(ECCV 2026)"
    [/Neural Information Processing Systems/i, 'NeurIPS'],
    [/International Conference on Machine Learning/i, 'ICML'],
    [/Conference on Learning Representations/i, 'ICLR'],
    [/Machine Learning for Health/i, 'ML4H'],
    [/\AOPT \d{4}: Optimization for Machine Learning/i, 'OPT Workshop'],
    [/Workshop on Scalable 3D Scene Generation/i, 'S3DSGR Workshop'],
    [/PLOS ONE/i, 'PLOS ONE']
  ].freeze

  module_function

  def build(entry, meta)
    kind = entry[:archiveprefix] ? 'Preprint' : KINDS[entry.type]
    venue = text(entry[:booktitle] || entry[:journal])
    {
      'key' => entry.key.to_s,
      'title' => text(entry[:title]),
      'authors' => entry[:author].map { |n| text([n.first, n.prefix, n.last, n.suffix].compact.join(' ')) },
      'equal' => meta['equal'],
      'year' => entry[:year].to_s.to_i,
      'month' => month(entry[:month]),
      'day' => entry[:day] && entry[:day].to_s.to_i,
      'kind' => kind,
      'venue_full' => venue_full(entry, kind, venue),
      'venue_short' => meta['venue'] || entry[:archiveprefix]&.to_s || venue_short(kind, venue),
      'paper_url' => entry[:doi] ? "https://doi.org/#{entry[:doi]}" : entry[:url]&.to_s,
      'project' => meta['project'],
      'code' => link(meta['code']),
      'bibtex' => bibtex(entry),
      'abstract' => text(entry[:abstract]),
      'themes' => Array(meta['themes']),
      'featured' => meta['featured'] == true,
      'short' => meta['short'],
      'summary' => meta['summary']
    }
  end

  # LaTeX to plain text, or nil when there is nothing left.
  def text(value)
    plain = value.to_s.gsub('\prime', '′').gsub(/(?<!\\)\$/, '') # simple inline math
    plain = LaTeX.decode(plain).gsub(/[{}]/, '').gsub(/\s+/, ' ').strip
    plain.empty? ? nil : plain
  end

  def venue_full(entry, kind, venue)
    return "#{entry[:archiveprefix]}:#{entry[:eprint]}" if entry[:archiveprefix] && entry[:eprint]
    return ['PhD dissertation', text(entry[:number])].compact.join(', ') if kind == 'Dissertation'

    volume = text(entry[:volume])
    number = text(entry[:number])
    issue = volume && number ? "#{volume}(#{number})" : volume || number
    [venue, issue].compact.join(', ')
  end

  def venue_short(kind, venue)
    return 'PhD dissertation' if kind == 'Dissertation'
    return kind if kind == 'Preprint' || venue.nil?

    VENUES.each do |pattern, label|
      match = venue.match(pattern)
      return label || match[1] if match
    end
    venue
  end

  def month(value)
    return nil if value.nil?
    Date::ABBR_MONTHNAMES.index(value.to_s[0, 3].capitalize) || value.to_s.to_i
  end

  # papers.yml uses `code: None` for papers without public code.
  def link(value)
    value = value.to_s.strip
    value.empty? || value.casecmp('none').zero? ? nil : value
  end

  def bibtex(entry)
    copy = entry.dup
    copy.delete(:abstract)
    copy.delete(:month_numeric) # added by bibtex-ruby, not in ref.bib
    copy.to_s
  end

  # Newest first; a missing month or day sorts last within its year or month.
  def order(paper)
    [-paper['year'], -paper['month'].to_i, -paper['day'].to_i, paper['title'].downcase, paper['title']]
  end

  class Generator < Jekyll::Generator
    safe true

    def generate(site)
      meta = site.data['papers'] || {}
      entries = BibTeX.open(File.join(site.source, 'assets', 'ref.bib')).select { |e| e.is_a?(BibTeX::Entry) }
      (meta.keys - entries.map { |e| e.key.to_s }).each do |key|
        Jekyll.logger.warn 'Papers:', "#{key} is in papers.yml but not in ref.bib"
      end

      papers = entries.map { |e| Papers.build(e, meta[e.key.to_s] || {}) }.sort_by { |p| Papers.order(p) }
      site.data['publications'] = papers
      select_for_themes(site.data['research'], papers)
    end

    private

    def select_for_themes(research, papers)
      return unless research && research['themes']

      selection = research['selection'] || {}
      max = (selection['max_per_theme'] || 4).to_i
      cutoff = Time.now.year - (selection['recent_years'] || 2).to_i + 1

      research['themes'].each do |theme|
        tagged = papers.select { |p| p['themes'].include?(theme['slug']) }
        featured, others = tagged.partition { |p| p['featured'] }
        published, preprints = others.select { |p| p['year'] >= cutoff }.partition { |p| p['kind'] != 'Preprint' }
        picked = featured + (published + preprints).first([max - featured.size, 0].max)
        theme['shown'] = tagged.select { |p| picked.include?(p) }
        theme['count'] = tagged.size
      end
    end
  end
end
