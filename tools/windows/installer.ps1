# Installe ou met à jour Fait d'hier sous Windows. Peut être relancé sans risque.
# Dans PowerShell :
#   irm https://raw.githubusercontent.com/Twear81/fait-dhier/main/tools/windows/installer.ps1 | iex
# Pour choisir un autre dossier ou un autre dépôt : variables FAITDHIER_DIR et FAITDHIER_REPO.

function Install-FaitDhier {
  $ErrorActionPreference = 'Stop'
  $dir = if ($env:FAITDHIER_DIR) { $env:FAITDHIER_DIR } else { 'C:\fait-dhier' }
  $repo = if ($env:FAITDHIER_REPO) { $env:FAITDHIER_REPO } else { 'https://github.com/Twear81/fait-dhier.git' }

  function Step($text) { Write-Host "`n== $text" -ForegroundColor Cyan }
  function Test-Tool($name) { [bool](Get-Command $name -ErrorAction SilentlyContinue) }
  # Les programmes tout juste installés ne sont pas encore dans le PATH de cette fenêtre
  function Update-Path {
    $env:Path = (@($env:Path, [Environment]::GetEnvironmentVariable('Path', 'Machine'), [Environment]::GetEnvironmentVariable('Path', 'User')) | Where-Object { $_ }) -join ';'
  }
  function Install-Package($id, $label) {
    if (-not (Test-Tool 'winget')) { throw "winget est absent. Installe « Programme d'installation d'application » depuis le Microsoft Store, puis relance." }
    Write-Host "Installation de $label (accepte la fenêtre de Windows si elle apparaît)..."
    winget install --id $id --exact --source winget --silent --accept-source-agreements --accept-package-agreements
    Update-Path
  }
  function Assert-Ok($label) { if ($LASTEXITCODE -ne 0) { throw "Échec : $label (code $LASTEXITCODE)" } }

  Step '1/6 Programmes nécessaires'
  Update-Path
  if (-not (Test-Tool 'git')) { Install-Package 'Git.Git' 'Git' }
  if (-not (Test-Tool 'node')) { Install-Package 'OpenJS.NodeJS.LTS' 'Node.js' }
  if (-not (Test-Tool 'uv')) { Install-Package 'astral-sh.uv' 'uv (Python)' }
  $vc = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\x64' -ErrorAction SilentlyContinue
  if (-not $vc -or $vc.Installed -ne 1) { Install-Package 'Microsoft.VCRedist.2015+.x64' 'Visual C++ Redistributable' }
  foreach ($tool in 'git', 'node', 'npm.cmd', 'uv') {
    if (-not (Test-Tool $tool)) { throw "$tool est introuvable. Ferme cette fenêtre, ouvre un nouveau PowerShell et relance la même commande." }
  }
  $node = [int]((node -p 'process.versions.node.split(String.fromCharCode(46))[0]'))
  if ($node -lt 22) { throw "Node.js est trop ancien (version $node, il faut 22 ou plus). Mets-le à jour depuis https://nodejs.org puis relance." }
  Write-Host 'ok'

  Step "2/6 Projet dans $dir"
  if (Test-Path "$dir\.git") {
    git -C $dir pull --ff-only
    if ($LASTEXITCODE -ne 0) { Write-Host "Mise à jour impossible automatiquement, le projet reste tel quel. Demande à Claude : « récupère les mises à jour du projet sans perdre mon travail »." -ForegroundColor Yellow }
  } else {
    if ((Test-Path $dir) -and (Get-ChildItem $dir -Force | Select-Object -First 1)) { throw "$dir existe déjà et n'est pas vide. Renomme ce dossier, puis relance." }
    git clone $repo $dir
    Assert-Ok 'téléchargement du projet'
  }
  # Identité utilisée pour les sauvegardes locales, seulement s'il n'y en a pas déjà une
  if (-not (git -C $dir config user.name)) { git -C $dir config user.name $env:USERNAME }
  if (-not (git -C $dir config user.email)) { git -C $dir config user.email 'fait-dhier@localhost' }

  Push-Location $dir
  try {
    Step '3/6 Moteur vidéo'
    npm.cmd ci --no-audit --no-fund
    Assert-Ok 'installation du moteur vidéo'
    node node_modules/@remotion/cli/remotion-cli.js browser ensure
    Assert-Ok 'téléchargement du navigateur de rendu'

    Step '4/6 Outils pour la voix'
    if (-not (Test-Path 'tools\.venv\Scripts\python.exe')) {
      uv venv -p 3.12 tools/.venv
      Assert-Ok 'installation de Python'
    }
    uv pip install -p tools/.venv -r tools/requirements.txt
    Assert-Ok 'installation des outils Python'

    Step '5/6 Modèle de transcription (environ 1,6 Go la première fois)'
    node tools/python.mjs -c "from faster_whisper import download_model; download_model('large-v3-turbo')"
    if ($LASTEXITCODE -ne 0) { Write-Host 'Téléchargement incomplet : il reprendra à la première vidéo.' -ForegroundColor Yellow }

    Step '6/6 Clé gratuite pour la voix (Google AI Studio)'
    $envFile = Join-Path $dir '.env'
    if ((Test-Path $envFile) -and (Select-String -Path $envFile -Pattern '^(GEMINI|OPENROUTER)_API_KEY=\s*\S+' -Quiet)) { Write-Host 'déjà enregistrée' }
    else {
      Write-Host 'Crée une clé gratuite sur https://aistudio.google.com/apikey (compte Google, sans carte bancaire).'
      $key = "$(Read-Host 'Colle la clé ici puis Entrée (ou Entrée seule pour le faire plus tard)')".Trim()
      if ($key) { [IO.File]::WriteAllText($envFile, "GEMINI_API_KEY=$key`n") }
    }

    Step 'Vérification'
    node tools/doctor.mjs
    if ($LASTEXITCODE -eq 0) {
      Write-Host "`nC'est installé. Ferme complètement Claude puis rouvre-le, choisis le dossier $dir et écris : /nouvel-episode" -ForegroundColor Green
    } else {
      Write-Host "`nIl reste un point à régler (ligne MANQUE ci-dessus). Ensuite, relance la même commande." -ForegroundColor Yellow
    }
  } finally { Pop-Location }
}

try { Install-FaitDhier } catch { Write-Host "`nInstallation interrompue : $($_.Exception.Message)" -ForegroundColor Red }
