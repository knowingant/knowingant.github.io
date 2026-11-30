# Jekyll 3 / Liquid 4 still call taint APIs that were removed in Ruby 3.2+.
# Loaded via RUBYOPT by serve_site.sh (GitHub Pages runs in safe mode and
# would ignore it in _plugins/, and its own Ruby does not need it).
class Object
  unless method_defined?(:tainted?)
    def tainted?
      false
    end
  end

  unless method_defined?(:untaint)
    def untaint
      self
    end
  end
end
