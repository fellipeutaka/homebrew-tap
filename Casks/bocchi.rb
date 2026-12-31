cask "bocchi" do
  version "0.1.0"
  sha256 "6011b52b54f3e72da60cf133109c695dd7a1cf9b12bb5afc955aea985eae51ad"

  url "https://github.com/fellipeutaka/homebrew-tap/releases/download/bocchi-v0.1.0/bocchi-0.1.0-macos-arm64.zip"
  name "Bocchi"
  desc "Local audio and video transcription"
  homepage "https://github.com/fellipeutaka/homebrew-tap"

  if OS.mac? && MacOS.full_version < "27.2.1"
    disable! date: "2026-12-30", because: "requires macOS 27.2.1 or later"
  end

  depends_on arch: :arm64
  depends_on formula: "ffmpeg"
  depends_on macos: :golden_gate

  app "Bocchi.app"

  caveats <<~EOS
    Requires macOS 27.2.1 or later.
    This preview is ad hoc signed and not notarized. If macOS blocks the first
    launch, see https://support.apple.com/102445 for the per-app approval steps.
  EOS
end
