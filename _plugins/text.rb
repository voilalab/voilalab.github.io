# Filters for the Markdown text in _data/, shared by every front end.
module SiteText
  # Markdown to HTML. Links to this site respect `baseurl`; external links open in a new tab.
  def rich_text(text)
    html = @context.registers[:site].find_converter_instance(Jekyll::Converters::Markdown).convert(text.to_s)
    html.gsub(/<a href="([^"]*)"/) do
      url = Regexp.last_match(1)
      if url.start_with?('/')
        %(<a href="#{relative_url(url)}")
      elsif url.start_with?('http')
        %(<a href="#{url}" target="_blank" rel="noopener noreferrer")
      else
        %(<a href="#{url}")
      end
    end
  end

  # The same, without the surrounding <p>, for one-line text.
  def rich_text_inline(text)
    rich_text(text).gsub(%r{</?p>}, '').strip
  end

  # Stable ID for a news item, e.g. "2026-12-24-code-and-reconstruction-examples-for-care-inr".
  # Existing links and the RSS feed depend on it: "news-<id>".
  def news_id(article)
    text = rich_text(article['headline']).gsub(/<[^>]+>/, '')
    words = "#{article['date'].strftime('%Y-%m-%d')}-#{text}".split.first(6).join(' ')
    Jekyll::Utils.slugify(words)
  end
end

Liquid::Template.register_filter(SiteText)
