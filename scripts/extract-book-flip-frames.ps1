param(
  [Parameter(Mandatory = $true)]
  [string]$Source,

  [Parameter(Mandatory = $true)]
  [string]$OutputDir,

  [int]$FrameCount = 145,

  [ValidateRange(1, 100)]
  [int]$Quality = 82
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) {
  throw "Source video not found: $Source"
}

if ($FrameCount -lt 2) {
  throw "FrameCount must be at least 2."
}

New-Item -ItemType Directory -Force -Path $OutputDir | Out-Null
Get-ChildItem -LiteralPath $OutputDir -Filter "frame-*.jpg" -File | Remove-Item -Force

Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase

$player = New-Object System.Windows.Media.MediaPlayer
$player.ScrubbingEnabled = $true
$player.Open([Uri]$Source)

$deadline = [DateTime]::UtcNow.AddSeconds(12)
while (
  ($player.NaturalVideoWidth -le 0 -or
    $player.NaturalVideoHeight -le 0 -or
    -not $player.NaturalDuration.HasTimeSpan) -and
  [DateTime]::UtcNow -lt $deadline
) {
  Start-Sleep -Milliseconds 100
}

$width = [int]$player.NaturalVideoWidth
$height = [int]$player.NaturalVideoHeight

if ($width -le 0 -or $height -le 0 -or -not $player.NaturalDuration.HasTimeSpan) {
  $player.Close()
  throw "Unable to read video dimensions or duration."
}

$duration = $player.NaturalDuration.TimeSpan.TotalSeconds

$player.Play()
Start-Sleep -Milliseconds 500
$player.Pause()

for ($i = 0; $i -lt $FrameCount; $i++) {
  $progress = $i / ($FrameCount - 1)
  $position = [TimeSpan]::FromSeconds($duration * $progress)
  $player.Position = $position

  # Allow the seeked frame to refresh before DrawVideo captures it.
  Start-Sleep -Milliseconds 250

  $visual = New-Object System.Windows.Media.DrawingVisual
  $context = $visual.RenderOpen()
  $rect = New-Object System.Windows.Rect(0, 0, $width, $height)
  $context.DrawVideo($player, $rect)
  $context.Close()

  $bitmap = New-Object System.Windows.Media.Imaging.RenderTargetBitmap(
    $width,
    $height,
    96,
    96,
    [System.Windows.Media.PixelFormats]::Pbgra32
  )
  $bitmap.Render($visual)

  $encoder = New-Object System.Windows.Media.Imaging.JpegBitmapEncoder
  $encoder.QualityLevel = $Quality
  $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($bitmap))

  $fileName = "frame-{0:D4}.jpg" -f ($i + 1)
  $target = Join-Path $OutputDir $fileName
  $stream = [System.IO.File]::Open($target, [System.IO.FileMode]::Create)
  try {
    $encoder.Save($stream)
  } finally {
    $stream.Close()
  }

  if (($i + 1) % 25 -eq 0 -or $i -eq ($FrameCount - 1)) {
    Write-Output ("Extracted {0}/{1}" -f ($i + 1), $FrameCount)
  }
}

$player.Close()

Write-Output ("Frames written to {0}" -f (Resolve-Path -LiteralPath $OutputDir))
