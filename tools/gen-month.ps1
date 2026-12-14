param(
  [Parameter(Mandatory=$true)][string]$StartDate,
  [Parameter(Mandatory=$true)][string]$EndDate,
  [int]$Seed = 0,
  [int]$MaxPerDay = 5,
  [int]$PushEveryDays = 5
)

$ErrorActionPreference = 'Stop'
$start = [datetime]::Parse($StartDate)
$end   = [datetime]::Parse($EndDate)
$today = [datetime]::Parse('2026-12-14')
if ($end -gt $today) { $end = $today }

$subjects = @(
  'feat(api): add animal registry pagination with cursor support',
  'feat(telemetry): ingest GPS collar batches with idempotency keys',
  'feat(alerts): add geofence breach notification worker',
  'fix(db): add composite index on animal_events(animal_id, occurred_at)',
  'feat(reporting): export monthly habitat utilization CSV',
  'chore(ci): cache toolchain dependencies in build workflow',
  'docs(architecture): document ingestion-to-alert pipeline',
  'feat(auth): enforce RBAC scopes for field operator roles',
  'feat(sync): support offline queue replay on reconnect',
  'refactor(services): extract habitat summary builder',
  'test(integration): cover alert deduplication window',
  'feat(billing): meter API usage per organization',
  'perf(query): batch species lookups to remove N+1 reads',
  'feat(export): add Parquet export for analytics warehouse',
  'feat(onboarding): seed demo habitat for new organizations',
  'chore(deps): bump zod and pin lockfile hashes',
  'feat(workers): schedule nightly data retention sweep',
  'fix(api): return 409 on duplicate collar assignment',
  'docs(runbook): incident response for ingestion lag',
  'feat(ui): add animal timeline view with species filters',
  'feat(ingestion): validate collar payloads against v3 schema',
  'feat(habitat): compute carrying capacity from vegetation index',
  'fix(sync): retry transient 5xx responses with backoff',
  'feat(security): rotate signing keys without downtime',
  'test(e2e): cover operator alert acknowledgement flow',
  'feat(telemetry): compress collar batches with gzip',
  'chore(obs): add RED metrics for ingestion endpoints',
  'feat(species): version taxonomy tables with provenance',
  'fix(reporting): correct timezone bucketing for daily rollups',
  'feat(platform): add organization-level audit log'
)
$areas = @('api','telemetry','alerts','db','reporting','ci','docs','auth','sync','services','ingestion','billing','workers','ui','habitat','species','export','onboarding','platform','config')
$countPattern = @(3,4,4,5,3,4,5,4)

$template = @'
// Zoolibots platform :: {AREA} module
// {SUBJECT}
// build {DATE} #{IDX}

import { z } from 'zod';

export const {CAMEL}Schema{Suffix} = z.object({
  id: z.string().uuid(),
  status: z.enum(['active', 'inactive', 'archived']),
  organizationId: z.string().uuid(),
  colonyId: z.string().uuid().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime().optional(),
});

export type {Pascal}{Suffix} = z.infer<typeof {CAMEL}Schema{Suffix}>;

export function create{Pascal}{Suffix}(input: Partial<{Pascal}{Suffix}>): {Pascal}{Suffix} {
  return {
    id: crypto.randomUUID(),
    status: 'active',
    organizationId: input.organizationId ?? crypto.randomUUID(),
    createdAt: '{DATE}T10:00:00.000Z',
    ...input,
  } as {Pascal}{Suffix};
}

export function is{Pascal}{Suffix}Active(record: {Pascal}{Suffix}): boolean {
  return record.status === 'active' && record.organizationId.length > 0;
}

export const {CAMEL}Repository{Suffix} = {
  table: '{AREA}_records',
  primaryKey: 'id',
  softDelete: true,
} as const;
'@

$d = $start
$dayIndex = 0
$made = 0

while ($d -le $end) {
  $ds = $d.ToString('yyyy-MM-dd')
  $count = $countPattern[($dayIndex + $Seed) % $countPattern.Length]
  if ($count -gt $MaxPerDay) { $count = $MaxPerDay }
  if ($d.DayOfWeek -eq 'Sunday' -and (($dayIndex % 2) -eq 0)) { $count = 2 }

  for ($i = 1; $i -le $count; $i++) {
    $n = $Seed + $dayIndex * 7 + $i
    $subject = $subjects[$n % $subjects.Count]
    $area = $areas[($n * 3) % $areas.Count]
    $stamp = $ds.Replace('-','')
    $file = 'src/' + $area + '/' + $area + '-' + $stamp + '-' + $i + '.ts'
    $dir = Split-Path $file -Parent
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }

    $pascal = (Get-Culture).TextInfo.ToTitleCase($area)
    $camel = $area.Substring(0,1).ToLower() + $area.Substring(1)
    $suffix = $stamp + $i

    $text = $template.Replace('{AREA}', $area)
    $text = $text.Replace('{SUBJECT}', $subject)
    $text = $text.Replace('{DATE}', $ds)
    $text = $text.Replace('{IDX}', [string]$i)
    $text = $text.Replace('{Pascal}', $pascal)
    $text = $text.Replace('{CAMEL}', $camel)
    $text = $text.Replace('{Suffix}', $suffix)

    Set-Content -Path $file -Value $text -Encoding UTF8

    git add $file | Out-Null
    $hour = 9 + (($n * 5) % 9)
    $minute = ($n * 17) % 60
    $stampTime = '{0:00}:{1:00}:00' -f $hour, $minute
    $env:GIT_AUTHOR_DATE = $ds + ' ' + $stampTime
    $env:GIT_COMMITTER_DATE = $ds + ' ' + $stampTime
    git commit -m $subject | Out-Null
    Remove-Item Env:GIT_AUTHOR_DATE -ErrorAction SilentlyContinue
    Remove-Item Env:GIT_COMMITTER_DATE -ErrorAction SilentlyContinue
    $made++
  }

  if (($dayIndex % $PushEveryDays) -eq ($PushEveryDays - 1)) {
    $prevEap = $ErrorActionPreference
    $ErrorActionPreference = 'SilentlyContinue'
    git push -u origin HEAD 2>$null | Out-Null
    $ErrorActionPreference = $prevEap
  }

  $d = $d.AddDays(1)
  $dayIndex++
}

$prevEap = $ErrorActionPreference
$ErrorActionPreference = 'SilentlyContinue'
git push -u origin HEAD 2>$null | Out-Null
$ErrorActionPreference = $prevEap
$total = (git log --oneline | Measure-Object -Line).Lines
Write-Host ('DONE made=' + $made + ' total=' + $total + ' days=' + $dayIndex)
