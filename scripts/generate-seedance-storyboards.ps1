$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$outDir = Join-Path $root 'output\seedance-storyboards'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-Font([float]$size, [int]$style = 0) {
  foreach ($name in @('Microsoft YaHei UI', 'Microsoft YaHei', 'Arial')) {
    try { return [System.Drawing.Font]::new($name, $size, [System.Drawing.FontStyle]$style) } catch {}
  }
  return [System.Drawing.Font]::new([System.Drawing.FontFamily]::GenericSansSerif, $size, [System.Drawing.FontStyle]$style)
}

function Draw-Text($g, [string]$text, $font, $brush, [System.Drawing.RectangleF]$rect) {
  $fmt = [System.Drawing.StringFormat]::new()
  $fmt.Trimming = [System.Drawing.StringTrimming]::EllipsisWord
  $g.DrawString($text, $font, $brush, $rect, $fmt)
  $fmt.Dispose()
}

function Draw-Arrow($g, [float]$x1, [float]$y1, [float]$x2, [float]$y2) {
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::Black, 4)
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::ArrowAnchor
  $g.DrawLine($pen, $x1, $y1, $x2, $y2)
  $pen.Dispose()
}

function Draw-Fairy($g, [float]$x, [float]$y, [string]$label, [string]$pose, [float]$scale = 1.0) {
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::Black, [Math]::Max(2, 3 * $scale))
  $brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
  $font = New-Font (18 * $scale) 1
  $head = 18 * $scale
  $body = 55 * $scale

  if ($pose -eq 'bow') {
    $g.FillEllipse($brush, $x - $head, $y - 8 * $scale, $head * 2, $head * 2)
    $g.DrawEllipse($pen, $x - $head, $y - 8 * $scale, $head * 2, $head * 2)
    $g.DrawLine($pen, $x, $y + 25 * $scale, $x + 55 * $scale, $y + 58 * $scale)
    $g.DrawLine($pen, $x + 30 * $scale, $y + 45 * $scale, $x + 68 * $scale, $y + 34 * $scale)
    $g.DrawLine($pen, $x + 52 * $scale, $y + 57 * $scale, $x + 83 * $scale, $y + 77 * $scale)
  } else {
    $g.FillEllipse($brush, $x - $head, $y - $head, $head * 2, $head * 2)
    $g.DrawEllipse($pen, $x - $head, $y - $head, $head * 2, $head * 2)
    $g.DrawEllipse($pen, $x - 8 * $scale, $y - 5 * $scale, 4 * $scale, 4 * $scale)
    $g.DrawEllipse($pen, $x + 5 * $scale, $y - 5 * $scale, 4 * $scale, 4 * $scale)
    $g.DrawLine($pen, $x, $y + $head, $x, $y + $head + $body)
    $g.DrawEllipse($pen, $x - 62 * $scale, $y + 8 * $scale, 50 * $scale, 40 * $scale)
    $g.DrawEllipse($pen, $x + 12 * $scale, $y + 8 * $scale, 50 * $scale, 40 * $scale)
    if ($pose -eq 'point') {
      $g.DrawLine($pen, $x + 15 * $scale, $y + 42 * $scale, $x + 70 * $scale, $y + 25 * $scale)
      $g.DrawLine($pen, $x - 15 * $scale, $y + 42 * $scale, $x - 50 * $scale, $y + 58 * $scale)
    } elseif ($pose -eq 'hold') {
      $g.DrawLine($pen, $x + 15 * $scale, $y + 42 * $scale, $x + 45 * $scale, $y + 38 * $scale)
      $g.DrawLine($pen, $x - 15 * $scale, $y + 42 * $scale, $x - 45 * $scale, $y + 38 * $scale)
    } elseif ($pose -eq 'cry') {
      $g.DrawArc($pen, $x - 10 * $scale, $y + 7 * $scale, 20 * $scale, 14 * $scale, 200, 140)
      $g.DrawLine($pen, $x + 15 * $scale, $y + 42 * $scale, $x + 50 * $scale, $y + 70 * $scale)
      $g.DrawLine($pen, $x - 15 * $scale, $y + 42 * $scale, $x - 50 * $scale, $y + 70 * $scale)
    } else {
      $g.DrawLine($pen, $x + 15 * $scale, $y + 42 * $scale, $x + 50 * $scale, $y + 52 * $scale)
      $g.DrawLine($pen, $x - 15 * $scale, $y + 42 * $scale, $x - 50 * $scale, $y + 52 * $scale)
    }
    $g.DrawArc($pen, $x - 16 * $scale, $y + $head + $body, 22 * $scale, 35 * $scale, 5, 150)
    $g.DrawArc($pen, $x + 2 * $scale, $y + $head + $body, 22 * $scale, 35 * $scale, 25, 150)
  }

  $g.DrawEllipse([System.Drawing.Pen]::new([System.Drawing.Color]::Gray, 1), $x - 35 * $scale, $y + 108 * $scale, 70 * $scale, 10 * $scale)
  $g.DrawString($label, $font, [System.Drawing.Brushes]::Black, $x - 24 * $scale, $y + 118 * $scale)
  $font.Dispose(); $pen.Dispose(); $brush.Dispose()
}

function Draw-Set($g, [System.Drawing.RectangleF]$r, [string]$loc) {
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::Black, 3)
  $thin = [System.Drawing.Pen]::new([System.Drawing.Color]::Gray, 2)
  switch ($loc) {
    'stall' {
      $g.DrawRectangle($pen, $r.X + 40, $r.Y + 205, $r.Width - 80, 72)
      $g.DrawRectangle($thin, $r.X + 115, $r.Y + 92, $r.Width - 230, 38)
      for ($i=0; $i -lt 8; $i++) { $g.DrawEllipse($thin, $r.X + 75 + $i*50, $r.Y + 226, 25, 18) }
    }
    'empty' {
      $g.DrawRectangle($pen, $r.X + 55, $r.Y + 205, $r.Width - 110, 72)
      $g.DrawEllipse($thin, $r.X + 210, $r.Y + 222, 80, 24)
      $g.DrawString('EMPTY STALL', (New-Font 18 1), [System.Drawing.Brushes]::Black, $r.X + 70, $r.Y + 170)
    }
    'bridge' {
      $g.DrawArc($pen, $r.X + 165, $r.Y + 210, 160, 90, 180, 180)
      $g.DrawLine($thin, $r.X + 70, $r.Y + 285, $r.Right - 70, $r.Y + 285)
      $g.DrawLine($thin, $r.X + 120, $r.Y + 70, $r.X + 235, $r.Y + 285)
      $g.DrawLine($thin, $r.Right - 120, $r.Y + 70, $r.X + 285, $r.Y + 285)
    }
    'milk' {
      $g.DrawRectangle($pen, $r.X + 65, $r.Y + 86, $r.Width - 130, 175)
      $g.DrawRectangle($thin, $r.X + 100, $r.Y + 120, 95, 88)
      $g.DrawString('TEA SHOP', (New-Font 20 1), [System.Drawing.Brushes]::Black, $r.X + 215, $r.Y + 115)
    }
    'flower' {
      $g.DrawArc($pen, $r.X + 200, $r.Y + 225, 130, 70, 180, 180)
      $g.DrawLine($thin, $r.X + 75, $r.Y + 285, $r.Right - 65, $r.Y + 285)
      for ($i=0; $i -lt 16; $i++) { $g.DrawEllipse($thin, $r.X + 35 + ($i*30), $r.Y + 210 + (($i%3)*18), 16, 16) }
    }
    'museum' {
      $g.DrawRectangle($pen, $r.X + 50, $r.Y + 190, $r.Width - 100, 82)
      $g.DrawRectangle($thin, $r.X + 90, $r.Y + 110, 150, 55)
      $g.DrawString('MUSEUM', (New-Font 22 1), [System.Drawing.Brushes]::Black, $r.X + 100, $r.Y + 124)
      for ($i=0; $i -lt 7; $i++) { $g.DrawEllipse($thin, $r.X + 90 + $i*50, $r.Y + 220, 25, 20) }
    }
  }
  $pen.Dispose(); $thin.Dispose()
}

$boards = @(
  @{ File='01_declutter_sale_9panel.png'; Title='01 Declutter Sale - 15s'; Loc='stall'; Captions=@('WS stall sign and sparkling treasures','Buyers gather at front side','Fluorite announces declutter plan','Insert: treasures glitter','Payment montage begins','Fluorite smiles but tears rise','Items leave one by one','She hesitates releasing bracelet','Emptying stall, fake smile') },
  @{ File='02_empty_stall_regret_9panel.png'; Title='02 Empty Stall Regret - 12-15s'; Loc='empty'; Captions=@('Empty table, round crystal mark','Phone screen faces Fluorite','Insert virtual coins feel cold','A dry leaf rolls by','Finger touches crystal mark','Memory: private moon crystal','She suddenly realizes','Stool flips as she turns','She flies out to chase') },
  @{ File='03_bridge_glass_bead_9panel.png'; Title='03 Bridge: Glass Bead - 15s'; Loc='bridge'; Captions=@('Bridge and gem road establish','Fluorite rushes in','She holds Obsidian hands','Insert glass bead between hands','She tells beach memory','Obsidian softens','Floating two-shot on path','He returns the bead','She flies to next place') },
  @{ File='04_milk_tea_brooch_9panel.png'; Title='04 Milk Tea: Fluorite Brooch - 15s'; Loc='milk'; Captions=@('Hibernation drinks milk tea','Fluorite locks onto brooch','Straw points to drinker','She points at brooch story','Insert glowing brooch','She shows knee scar','Hibernation feels sorry','Fluorite gestures bigger','Brooch about to return') },
  @{ File='05_flower_shop_shell_bracelet_9panel.png'; Title='05 Flower Shop: Shell Bracelet - 15s'; Loc='flower'; Captions=@('Flower path establish','Fluorite stops Shell Fairy','Deep bow in midair','Shell holds bracelet','Best friend shell story','Shell bursts into tears','Bracelet returns','Fluorite notices crown','She asks: for sale?') },
  @{ File='06_treasure_museum_final_9panel.png'; Title='06 Treasure Museum Finale - 15s'; Loc='museum'; Captions=@('Stall becomes treasure museum','Story cards beside treasures','Tourists take photos','Insert moon crystal card','Fluorite gives tour','Crowd reacts warmly','She spots shiny earrings','Insert pearl earrings sparkle','She asks: are they for sale?') }
)

$W = 2048; $H = 1536
$margin = 42; $headerH = 112; $gap = 22
$panelW = [Math]::Floor(($W - 2*$margin - 2*$gap) / 3)
$panelH = [Math]::Floor(($H - $headerH - $margin - 2*$gap) / 3)

foreach ($board in $boards) {
  $bmp = [System.Drawing.Bitmap]::new($W, $H)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::White)
  $titleFont = New-Font 42 1
  $noteFont = New-Font 20 0
  $capFont = New-Font 21 0
  $codeFont = New-Font 22 1
  $black = [System.Drawing.Brushes]::Black
  $panelPen = [System.Drawing.Pen]::new([System.Drawing.Color]::Black, 5)
  $light = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(248,248,248))

  $g.DrawString($board.Title, $titleFont, $black, $margin, 26)
  $g.DrawString('Black-and-white performance storyboard: staging, action, camera rhythm. Use with style anchor + Seedance prompt.', $noteFont, $black, $margin, 80)

  for ($i=0; $i -lt 9; $i++) {
    $col = $i % 3
    $row = [Math]::Floor($i / 3)
    $x = $margin + $col * ($panelW + $gap)
    $y = $headerH + $row * ($panelH + $gap)
    $r = [System.Drawing.RectangleF]::new($x, $y, $panelW, $panelH)
    $g.FillRectangle($light, $r)
    $g.DrawRectangle($panelPen, $x, $y, $panelW, $panelH)
    Draw-Set $g $r $board.Loc

    $shot = if ($i -eq 0) { 'WS' } elseif ($i -in 2,4,5,8) { 'CU' } else { 'MS' }
    $g.DrawString(('{0} {1}' -f ($i + 1), $shot), $codeFont, $black, $x + 14, $y + 10)

    switch ($board.Loc) {
      'stall' {
        $poseF = 'show'
        if ($i -ge 5) { $poseF = 'cry' }
        Draw-Fairy $g ($x + 270) ($y + 96) 'F' $poseF 0.82
        if ($i -ge 1) { Draw-Fairy $g ($x + 120) ($y + 128) 'O' 'hold' 0.60; Draw-Fairy $g ($x + 405) ($y + 130) 'B/H' 'hold' 0.58 }
      }
      'empty' {
        $poseF = 'cry'
        if ($i -ge 6) { $poseF = 'point' }
        Draw-Fairy $g ($x + 250) ($y + 105) 'F' $poseF 0.80
        if ($i -in 1,2) { $g.DrawRectangle([System.Drawing.Pens]::Black, $x + 312, $y + 116, 45, 70); $g.DrawString('phone back', (New-Font 11), $black, $x + 306, $y + 190) }
        if ($i -ge 6) { Draw-Arrow $g ($x + 315) ($y + 105) ($x + 440) ($y + 72) }
      }
      'bridge' {
        Draw-Fairy $g ($x + 205) ($y + 96) 'F' 'hold' 0.70
        Draw-Fairy $g ($x + 355) ($y + 104) 'O' 'hold' 0.70
        $g.DrawEllipse([System.Drawing.Pens]::Black, $x + 280, $y + 145, 24, 24)
        if ($i -in 1,8) { Draw-Arrow $g ($x + 55) ($y + 110) ($x + 160) ($y + 110) }
      }
      'milk' {
        $poseF = 'show'
        if ($i -ge 5) { $poseF = 'point' }
        Draw-Fairy $g ($x + 190) ($y + 108) 'F' $poseF 0.72
        Draw-Fairy $g ($x + 365) ($y + 110) 'H' 'hold' 0.70
        $g.DrawRectangle([System.Drawing.Pens]::Black, $x + 384, $y + 120, 28, 50)
        $g.DrawLine([System.Drawing.Pens]::Black, $x + 398, $y + 120, $x + 383, $y + 82)
      }
      'flower' {
        $poseF = 'show'
        if ($i -ge 2 -and $i -le 6) { $poseF = 'bow' }
        $poseS = 'hold'
        if ($i -ge 5) { $poseS = 'cry' }
        Draw-Fairy $g ($x + 205) ($y + 103) 'F' $poseF 0.70
        Draw-Fairy $g ($x + 365) ($y + 108) 'S' $poseS 0.70
        $g.DrawEllipse([System.Drawing.Pens]::Black, $x + 317, $y + 145, 38, 20)
      }
      'museum' {
        Draw-Fairy $g ($x + 275) ($y + 96) 'F' 'show' 0.72
        if ($i -ge 2) { Draw-Fairy $g ($x + 115) ($y + 130) 'T' 'hold' 0.52 }
        if ($i -ge 6) { $g.DrawEllipse([System.Drawing.Pens]::Black, $x + 405, $y + 130, 28, 18); Draw-Arrow $g ($x + 335) ($y + 95) ($x + 415) ($y + 132) }
      }
    }

    $captionRect = [System.Drawing.RectangleF]::new($x + 16, $y + $panelH - 78, $panelW - 32, 68)
    Draw-Text $g $board.Captions[$i] $capFont $black $captionRect
  }

  $path = Join-Path $outDir $board.File
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
  $titleFont.Dispose(); $noteFont.Dispose(); $capFont.Dispose(); $codeFont.Dispose(); $panelPen.Dispose(); $light.Dispose()
  Write-Host "saved $path"
}
