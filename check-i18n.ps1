$ProgressPreference = 'SilentlyContinue'
function Check($url, $needles, $forbid) {
  $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 20
  Write-Output "=== $url status=$($r.StatusCode) len=$($r.Content.Length) ==="
  foreach ($n in $needles) {
    Write-Output ("  {0} => {1}" -f $n, $r.Content.Contains($n))
  }
  foreach ($n in $forbid) {
    Write-Output ("  NOT {0} => {1}" -f $n, (-not $r.Content.Contains($n)))
  }
}

Check 'http://localhost:3000/zh' @(
  'id="about"', 'id="resume"', 'id="works"',
  'lang-switch', '个人简介', '作品展示',
  '林晓舟', '中文', 'English'
) @('Selected Works')

Check 'http://localhost:3000/en' @(
  'id="about"', 'id="resume"', 'id="works"',
  'lang-switch', 'About', 'Selected Works',
  '林晓舟', '中文', 'English'
) @('个人简介')
