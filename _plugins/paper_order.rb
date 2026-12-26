require 'jekyll-scholar'

# The one ordering for papers, used by the papers page and the research page:
# newest first by year, month, then day (a missing month or day sorts last), with
# ties broken alphabetically by title. Titles ignore case and BibTeX braces.
module PaperOrder
  def self.key(year:, month:, day:, title:)
    title = title.to_s.gsub(/[{}]/, '').gsub(/\s+/, ' ').strip
    [-year.to_s.to_i, -month_number(month).to_i, -day.to_s.to_i, title.downcase, title]
  end

  def self.month_number(month)
    return nil if month.nil?
    Date::ABBR_MONTHNAMES.index(month.to_s[0, 3].capitalize) || month.to_s.to_i
  end

  # Replaces jekyll-scholar's own sort, which compares titles braces and all.
  module Scholar
    def sort(entries)
      entries.sort_by do |e|
        PaperOrder.key(year: e[:year], month: e[:month], day: e[:day], title: e[:title])
      end
    end
  end
end

Jekyll::Scholar::Utilities.prepend(PaperOrder::Scholar)
