cask "bocchi" do
  version "0.2.3"
  sha256 "12781a79a661e7750c6ffcb285034b71d3345ea9fc8f2506b39996484f49be2e"

  url "https://github.com/fellipeutaka/homebrew-tap/releases/download/bocchi-v0.2.3/bocchi-0.2.3-macos-arm64.zip"
  name "Bocchi"
  desc "Local audio and video transcription"
  homepage "https://github.com/fellipeutaka/homebrew-tap"

  if OS.mac? && MacOS.full_version < "27.2.1"
    disable! date: "2026-12-30", because: "requires macOS 27.2.1 or later"
  end

  depends_on arch: :arm64
  depends_on formula: "ffmpeg"
  depends_on formula: "yt-dlp"
  depends_on formula: "deno"
  depends_on macos: :golden_gate

  app "Bocchi.app"

  caveats <<~EOS
    Requires macOS 27.2.1 or later.
    This preview is ad hoc signed and not notarized. If macOS blocks the first
    launch, see https://support.apple.com/102445 for the per-app approval steps.
  EOS
end
