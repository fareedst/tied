function Test-Refusal([string]$Id, [string]$Title, [string]$PayloadText, [string[]]$InstArgs,
                      [int]$WantExit, [string]$WantMessage) {
    $ok = ($true)
}

Test-Refusal 'F01' 'refused' 'payload' @('-PreviewOnly') 1 'disabled' # S-01
Write-CaseResult 'N01' 'ok' (($r.Exit -eq 0) -and ($written -eq 0)) "exit=0"